import { describe, expect, it } from 'vitest'
import { analyzeDatasets } from '../../src/engine/analyzeDatasets'
import { getCategoricalDistributionComparison, getDistributionSummary, getNonComparableColumns, getNumericDistributionComparison } from '../../src/features/drift/driftSelectors'
import type { ParsedDataset } from '../../src/types/dataset'
const data = (columns: string[], rows: Record<string, string[]>): ParsedDataset => ({ fileName: 'x.csv', columns, rows: Array.from({ length: rows[columns[0]].length }, (_, index) => Object.fromEntries(columns.map((column) => [column, rows[column][index]]))), rowCount: rows[columns[0]].length, columnCount: columns.length })
describe('drift selectors', () => {
  it('compares numeric and categorical profiles using shared profiling results', () => {
    const result = analyzeDatasets({ baseline: data(['number', 'status'], { number: ['1', '2'], status: ['active', 'inactive'] }), current: data(['number', 'status'], { number: ['2', '4'], status: ['active', 'offline'] }) })
    expect(getNumericDistributionComparison(result)[0].baseline.mean).toBe(1.5)
    expect(getCategoricalDistributionComparison(result)[0].categories).toEqual(expect.arrayContaining([expect.objectContaining({ value: 'offline', baseline: null })]))
    expect(getDistributionSummary(result)).toMatchObject({ numeric: 1, categorical: 1, comparable: 2 })
  })
  it('reports added, removed, and changed-type columns explicitly', () => {
    const result = analyzeDatasets({ baseline: data(['removed', 'changed'], { removed: ['x'], changed: ['1'] }), current: data(['added', 'changed'], { added: ['x'], changed: ['text'] }) })
    expect(getNonComparableColumns(result).map((item) => item.reason)).toEqual(expect.arrayContaining(['added', 'removed', 'type-changed']))
  })
})

