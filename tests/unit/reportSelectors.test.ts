import { describe, expect, it } from 'vitest'
import { serializeReportHtml, serializeReportJson, getReportPayload } from '../../src/features/reports/reportSelectors'
import type { AnalysisResult } from '../../src/types/analysis'

const result = {
  baseline: { fileName: '<base>.csv', columns: ['value'], rows: [], rowCount: 2, columnCount: 1 },
  current: { fileName: 'current.csv', columns: ['value'], rows: [], rowCount: 3, columnCount: 1 },
  baselineProfile: { rowCount: 2, columnCount: 1, duplicateRows: 0, duplicateExcessRows: 0, duplicateRate: 0, columns: [] },
  currentProfile: { rowCount: 3, columnCount: 1, duplicateRows: 0, duplicateExcessRows: 0, duplicateRate: 0, columns: [] },
  schemaComparison: { changes: [], addedColumns: [], removedColumns: [], typeChanges: [], orderChanges: [], totalChanges: 0 },
  schemaChanges: [],
  findings: [{ id: 'x', severity: 'warning', title: '<Unsafe>', description: 'Use & review', evidence: {} }],
} as AnalysisResult

describe('report selectors', () => {
  it('builds a stable payload and JSON export', () => {
    expect(getReportPayload(result, '2026-01-01T00:00:00.000Z')).toMatchObject({ generatedAt: '2026-01-01T00:00:00.000Z', baseline: { rows: 2 }, current: { rows: 3 } })
    const json = serializeReportJson(result, '2026-01-01T00:00:00.000Z')
    expect(JSON.parse(json).findings[0].title).toBe('<Unsafe>')
    expect(json).toContain('"schema"')
  })

  it('escapes dataset-controlled content in HTML export', () => {
    const html = serializeReportHtml(result, '2026-01-01T00:00:00.000Z')
    expect(html).toContain('&lt;base&gt;.csv')
    expect(html).toContain('&lt;Unsafe&gt;')
    expect(html).toContain('Use &amp; review')
    expect(html).not.toContain('<Unsafe>')
  })
})

