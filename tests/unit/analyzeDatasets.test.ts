import { describe, expect, it } from 'vitest'
import { analyzeDatasets } from '../../src/engine/analyzeDatasets'
import type { ParsedDataset } from '../../src/types/dataset'

const dataset = (fileName: string, columns: string[], rows: Record<string, string>[]): ParsedDataset => ({ fileName, columns, rows, rowCount: rows.length, columnCount: columns.length })

describe('analyzeDatasets', () => {
  it('orchestrates profiles, schema comparison, and findings', () => {
    const result = analyzeDatasets({ baseline: dataset('base.csv', ['value'], [{ value: '1' }, { value: '2' }]), current: dataset('current.csv', ['value', 'added'], [{ value: '' , added: 'x' }, { value: '2', added: 'y' }]) })
    expect(result.baselineProfile.rowCount).toBe(2)
    expect(result.currentProfile.columns[0].missingRate).toBe(50)
    expect(result.schemaComparison.addedColumns).toEqual(['added'])
    expect(result.findings.map((finding) => finding.id)).toContain('missing-rate-regression-value')
  })

  it('uses custom severity configuration without changing schema comparison', () => {
    const baseline = dataset('base.csv', ['value'], [{ value: '1' }])
    const current = dataset('current.csv', ['value', 'new'], [{ value: '1', new: 'x' }])
    const result = analyzeDatasets({ baseline, current, thresholds: { missingRateIncrease: { warning: 5, critical: 20 }, duplicateRateIncrease: { warning: 5, critical: 20 }, schema: { addedColumn: 'critical', removedColumn: 'warning', typeChanged: 'warning', orderChanged: 'informational' } } })
    expect(result.schemaComparison.addedColumns).toEqual(['new'])
    expect(result.findings.find((finding) => finding.id === 'schema-added-new')?.severity).toBe('critical')
  })
})
