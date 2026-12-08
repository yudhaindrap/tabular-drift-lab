import { describe, expect, it } from 'vitest'
import { analyzeDatasets } from '../../src/engine/analyzeDatasets'
import { getDuplicateComparison, getMissingValuesComparison, getNumericStatisticsComparison, getQualityFindings, getQualitySummary } from '../../src/features/quality/qualitySelectors'
import type { ParsedDataset } from '../../src/types/dataset'

const dataset = (fileName: string, columns: string[], rows: Record<string, string>[]): ParsedDataset => ({ fileName, columns, rows, rowCount: rows.length, columnCount: columns.length })

describe('quality selectors', () => {
  it('returns profile metrics and percentage-point missing deltas', () => {
    const result = analyzeDatasets({ baseline: dataset('base.csv', ['value', 'removed'], [{ value: '1', removed: 'x' }, { value: '2', removed: 'y' }]), current: dataset('current.csv', ['value', 'added'], [{ value: '', added: 'z' }, { value: '', added: 'z' }]) })
    expect(getQualitySummary(result).current.missingValues).toBe(2)
    expect(getMissingValuesComparison(result)).toEqual(expect.arrayContaining([{ column: 'removed', baseline: 0, current: null, delta: null, baselineAvailable: true, currentAvailable: false }, { column: 'added', baseline: null, current: 0, delta: null, baselineAvailable: false, currentAvailable: true }]))
    expect(getDuplicateComparison(result).current).toMatchObject({ rows: 2, duplicateRows: 1, duplicateRate: 50 })
    expect(getQualityFindings(result).some((finding) => finding.id === 'duplicate-rate-regression')).toBe(true)
  })

  it('returns numeric statistics without recalculating them', () => {
    const result = analyzeDatasets({ baseline: dataset('base.csv', ['value'], [{ value: '1' }, { value: '2' }]), current: dataset('current.csv', ['label'], [{ label: 'x' }]) })
    expect(getNumericStatisticsComparison(result)).toEqual([{ column: 'value', baseline: expect.objectContaining({ mean: 1.5 }), current: null }])
  })
})
