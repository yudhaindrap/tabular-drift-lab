import type { AnalysisResult } from '../../types/analysis'
import type { NumericStatistics } from '../../types/profiling'
import type { ColumnType } from '../../types/column'

export interface DistributionSummary { numeric: number; categorical: number; comparable: number; total: number }
export interface NumericDistributionComparison { column: string; baseline: NumericStatistics; current: NumericStatistics }
export interface CategoricalDistributionComparison { column: string; categories: { value: string; baseline: { count: number; percentage: number } | null; current: { count: number; percentage: number } | null }[] }
export interface NonComparableColumn { column: string; reason: 'added' | 'removed' | 'type-changed' | 'insufficient-data' | 'unknown-type'; baselineType?: ColumnType; currentType?: ColumnType }

export function getDistributionSummary(result: AnalysisResult): DistributionSummary {
  const numeric = getNumericDistributionComparison(result).length
  const categorical = getCategoricalDistributionComparison(result).length
  return { numeric, categorical, comparable: numeric + categorical, total: new Set([...result.baselineProfile.columns, ...result.currentProfile.columns].map((column) => column.name)).size }
}

export function getNumericDistributionComparison(result: AnalysisResult): NumericDistributionComparison[] {
  return pairedColumns(result).flatMap(({ column, baseline, current }) => baseline?.type === 'number' && current?.type === 'number' && baseline.statistics && current.statistics ? [{ column, baseline: baseline.statistics, current: current.statistics }] : [])
}

export function getCategoricalDistributionComparison(result: AnalysisResult): CategoricalDistributionComparison[] {
  return pairedColumns(result).filter(({ baseline, current }) => isCategorical(baseline?.type) && isCategorical(current?.type) && Boolean(baseline?.distribution?.length || current?.distribution?.length)).map(({ column, baseline, current }) => {
    const before = new Map((baseline?.distribution ?? []).map((item) => [item.value, item])); const after = new Map((current?.distribution ?? []).map((item) => [item.value, item]))
    return { column, categories: [...new Set([...before.keys(), ...after.keys()])].map((value) => ({ value, baseline: before.get(value) ? { count: before.get(value)!.count, percentage: before.get(value)!.percentage } : null, current: after.get(value) ? { count: after.get(value)!.count, percentage: after.get(value)!.percentage } : null })) }
  })
}

export function getNonComparableColumns(result: AnalysisResult): NonComparableColumn[] {
  const output: NonComparableColumn[] = []
  for (const { column, baseline, current } of pairedColumns(result)) {
    if (!baseline) output.push({ column, reason: 'added', currentType: current?.type })
    else if (!current) output.push({ column, reason: 'removed', baselineType: baseline.type })
    else if (baseline.type !== current.type) output.push({ column, reason: 'type-changed', baselineType: baseline.type, currentType: current.type })
    else if (baseline.type === 'unknown') output.push({ column, reason: 'unknown-type', baselineType: baseline.type, currentType: current.type })
    else if ((baseline.type === 'number' && !baseline.statistics) || (current.type === 'number' && !current.statistics) || (isCategorical(baseline.type) && !baseline.distribution?.length) || (isCategorical(current.type) && !current.distribution?.length)) output.push({ column, reason: 'insufficient-data', baselineType: baseline.type, currentType: current.type })
  }
  return output
}
function isCategorical(type: ColumnType | undefined) { return type === 'string' || type === 'boolean' }
function pairedColumns(result: AnalysisResult) { const baseline = new Map(result.baselineProfile.columns.map((item) => [item.name, item])); const current = new Map(result.currentProfile.columns.map((item) => [item.name, item])); return [...new Set([...baseline.keys(), ...current.keys()])].map((column) => ({ column, baseline: baseline.get(column), current: current.get(column) })) }
