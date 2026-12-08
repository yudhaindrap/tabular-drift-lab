import { describe, expect, it } from 'vitest'
import { getOverviewSummary } from '../../src/features/overview/overviewSelectors'
import type { AnalysisResult } from '../../src/types/analysis'

const result = {
  baseline: { fileName: 'base.csv', columns: ['a'], rows: [], rowCount: 1, columnCount: 1 },
  current: { fileName: 'current.csv', columns: ['a', 'b'], rows: [], rowCount: 2, columnCount: 2 },
  baselineProfile: { rowCount: 1, columnCount: 1, duplicateRows: 0, duplicateExcessRows: 0, duplicateRate: 0, columns: [{ name: 'a', type: 'number', totalValues: 1, missingCount: 0, missingRate: 0, uniqueCount: 1, duplicateCount: 0 }] },
  currentProfile: { rowCount: 2, columnCount: 2, duplicateRows: 0, duplicateExcessRows: 0, duplicateRate: 10, columns: [{ name: 'a', type: 'number', totalValues: 2, missingCount: 1, missingRate: 50, uniqueCount: 1, duplicateCount: 1 }, { name: 'b', type: 'string', totalValues: 2, missingCount: 0, missingRate: 0, uniqueCount: 2, duplicateCount: 0 }] },
  schemaComparison: { changes: [{ column: 'b', kind: 'added' }], addedColumns: ['b'], removedColumns: [], typeChanges: [], orderChanges: [], totalChanges: 1 },
  schemaChanges: [{ column: 'b', kind: 'added' }],
  findings: [
    { id: 'info', severity: 'informational', title: 'Info', description: '', evidence: {} },
    { id: 'critical', severity: 'critical', title: 'Critical', description: '', evidence: {} },
    { id: 'warning', severity: 'warning', title: 'Warning', description: '', evidence: {} },
  ],
} as AnalysisResult

describe('overview selectors', () => {
  it('summarizes findings, schema, quality, and severity-sorted recent findings', () => {
    const summary = getOverviewSummary(result)
    expect(summary.findings).toEqual({ critical: 1, warning: 1, informational: 1 })
    expect(summary.schema).toMatchObject({ added: 1, total: 1 })
    expect(summary.quality).toMatchObject({ currentMissingRate: 25, currentDuplicateRate: 10 })
    expect(summary.recentFindings.map((finding) => finding.severity)).toEqual(['critical', 'warning', 'informational'])
  })
})
