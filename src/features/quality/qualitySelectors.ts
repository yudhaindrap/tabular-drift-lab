import type { AnalysisResult, Finding } from '../../types/analysis'
import type { ColumnProfile, NumericStatistics } from '../../types/profiling'

export interface QualityDatasetSummary { rows: number; columns: number; missingValues: number; missingRate: number; duplicateRows: number; duplicateRate: number }
export interface MissingValuesComparison { column: string; baseline: number | null; current: number | null; delta: number | null; baselineAvailable: boolean; currentAvailable: boolean }
export interface DuplicateComparison { baseline: { rows: number; duplicateRows: number; duplicateRate: number }; current: { rows: number; duplicateRows: number; duplicateRate: number } }
export interface NumericStatisticsComparison { column: string; baseline: NumericStatistics | null; current: NumericStatistics | null }

export function getQualitySummary(result: AnalysisResult): { baseline: QualityDatasetSummary; current: QualityDatasetSummary } {
  return { baseline: summarize(result.baselineProfile), current: summarize(result.currentProfile) }
}

export function getMissingValuesComparison(result: AnalysisResult): MissingValuesComparison[] {
  const baseline = new Map(result.baselineProfile.columns.map((column) => [column.name, column]))
  const current = new Map(result.currentProfile.columns.map((column) => [column.name, column]))
  return [...new Set([...baseline.keys(), ...current.keys()])].map((column) => {
    const before = baseline.get(column); const after = current.get(column)
    return { column, baseline: before?.missingRate ?? null, current: after?.missingRate ?? null, delta: before && after ? after.missingRate - before.missingRate : null, baselineAvailable: Boolean(before), currentAvailable: Boolean(after) }
  })
}

export function getDuplicateComparison(result: AnalysisResult): DuplicateComparison {
  return { baseline: { rows: result.baselineProfile.rowCount, duplicateRows: result.baselineProfile.duplicateExcessRows, duplicateRate: result.baselineProfile.duplicateRate }, current: { rows: result.currentProfile.rowCount, duplicateRows: result.currentProfile.duplicateExcessRows, duplicateRate: result.currentProfile.duplicateRate } }
}

export function getNumericStatisticsComparison(result: AnalysisResult): NumericStatisticsComparison[] {
  const baseline = new Map(result.baselineProfile.columns.filter((column) => column.type === 'number').map((column) => [column.name, column]))
  const current = new Map(result.currentProfile.columns.filter((column) => column.type === 'number').map((column) => [column.name, column]))
  return [...new Set([...baseline.keys(), ...current.keys()])].map((column) => ({ column, baseline: baseline.get(column)?.statistics ?? null, current: current.get(column)?.statistics ?? null }))
}

export function getQualityFindings(result: AnalysisResult): Finding[] {
  return result.findings.filter((finding) => finding.id.startsWith('missing-rate-regression-') || finding.id === 'duplicate-rate-regression')
}

function summarize(profile: AnalysisResult['baselineProfile']): QualityDatasetSummary {
  const missingValues = profile.columns.reduce((total, column) => total + column.missingCount, 0)
  const totalValues = profile.columns.reduce((total, column) => total + column.totalValues, 0)
  return { rows: profile.rowCount, columns: profile.columnCount, missingValues, missingRate: totalValues ? (missingValues / totalValues) * 100 : 0, duplicateRows: profile.duplicateExcessRows, duplicateRate: profile.duplicateRate }
}

export function findColumnProfile(result: AnalysisResult, dataset: 'baseline' | 'current', column: string): ColumnProfile | undefined {
  return result[dataset === 'baseline' ? 'baselineProfile' : 'currentProfile'].columns.find((profile) => profile.name === column)
}
