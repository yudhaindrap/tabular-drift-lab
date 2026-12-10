import { describe, expect, it } from 'vitest'
import { serializeReportHtml, serializeReportJson, getReportPayload } from '../../src/features/reports/reportSelectors'
import type { AnalysisResult } from '../../src/types/analysis'

const result = {
  baseline: { fileName: '<base>.csv', columns: ['value'], rows: [], rowCount: 2, columnCount: 1 },
  current: { fileName: 'current.csv', columns: ['value'], rows: [], rowCount: 3, columnCount: 1 },
  baselineProfile: { rowCount: 2, columnCount: 1, duplicateRows: 0, duplicateExcessRows: 0, duplicateRate: 0, columns: [{ name: '<value>', type: 'string', totalValues: 2, missingCount: 1, missingRate: 50, uniqueCount: 1, duplicateCount: 1 }] },
  currentProfile: { rowCount: 3, columnCount: 1, duplicateRows: 1, duplicateExcessRows: 1, duplicateRate: 33, columns: [{ name: 'value', type: 'string', totalValues: 3, missingCount: 0, missingRate: 0, uniqueCount: 2, duplicateCount: 1 }] },
  schemaComparison: { changes: [{ column: '<new>', kind: 'added' }], addedColumns: ['<new>'], removedColumns: [], typeChanges: [], orderChanges: [], totalChanges: 1 },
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
    expect(html).toContain('@page{size:A4 portrait;margin:16mm}')
    expect(html).toContain('@media print')
    expect(html).toContain('.no-print{display:none!important}')
    expect(html).toContain('thead{display:table-header-group}')
    expect(html).toContain('1. Executive Summary')
    expect(html).toContain('6. Analysis Findings')
    expect(html).toContain('&lt;new&gt;')
    expect(html).toContain('Missing rate')
    expect(html).toContain('50%')
    expect(html).toContain('33%')
    expect(html).toContain('End of Report')
    expect(html).not.toContain('<script>')
  })
})

