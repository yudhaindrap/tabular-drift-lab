import { describe, expect, it } from 'vitest'
import { analyzeDatasets } from '../src/engine/analyzeDatasets'
import { getOverviewSummary } from '../src/features/overview/overviewSelectors'
import { getSchemaChanges } from '../src/features/schema/schemaSelectors'
import { getQualitySummary, getMissingValuesComparison, getQualityFindings } from '../src/features/quality/qualitySelectors'
import { getDistributionSummary, getNumericDistributionComparison, getCategoricalDistributionComparison } from '../src/features/drift/driftSelectors'
import { analysisReducer, initialAnalysisState } from '../src/types/analysisState'
import type { ParsedDataset } from '../src/types/dataset'

const dataset = (fileName: string, columns: string[], rows: Record<string, string>[]): ParsedDataset => ({ fileName, columns, rows, rowCount: rows.length, columnCount: columns.length })

describe('analysis dashboard integration flow', () => {
  it('makes one analysis result available consistently to every dashboard selector', () => {
    const baseline = dataset('baseline.csv', ['temperature', 'status'], [{ temperature: '20', status: 'active' }, { temperature: '22', status: 'inactive' }])
    const current = dataset('current.csv', ['temperature', 'status', 'region'], [{ temperature: '', status: 'active', region: 'west' }, { temperature: '30', status: 'offline', region: 'west' }])
    const result = analyzeDatasets({ baseline, current })

    expect(getOverviewSummary(result).quality.currentMissingRate).toBeCloseTo(16.6667, 3)
    expect(getSchemaChanges(result).map((row) => row.column)).toContain('region')
    expect(getQualitySummary(result).current.rows).toBe(current.rowCount)
    expect(getMissingValuesComparison(result).find((row) => row.column === 'temperature')?.delta).toBe(50)
    expect(getQualityFindings(result).map((finding) => finding.id)).toContain('missing-rate-regression-temperature')
    expect(getDistributionSummary(result)).toMatchObject({ numeric: 1, categorical: 1 })
    expect(getNumericDistributionComparison(result)[0].current.mean).toBe(30)
    expect(getCategoricalDistributionComparison(result)[0].categories.map((category) => category.value)).toEqual(expect.arrayContaining(['offline']))
  })

  it('clears the previous result when a new analysis starts or datasets reset', () => {
    const result = analyzeDatasets({ baseline: dataset('base.csv', ['value'], [{ value: '1' }]), current: dataset('current.csv', ['value'], [{ value: '2' }]) })
    const success = analysisReducer(initialAnalysisState, { type: 'success', result })
    expect(success.result).toBe(result)
    expect(analysisReducer(success, { type: 'start' })).toEqual({ status: 'analyzing', result: null, error: null })
    expect(analysisReducer(success, { type: 'reset' })).toEqual(initialAnalysisState)
  })
})
