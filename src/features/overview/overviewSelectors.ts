import type { AnalysisResult, Finding, Severity } from '../../types/analysis'

export interface OverviewSummary {
  findings: Record<Severity, number>
  schema: { added: number; removed: number; typeChanged: number; orderChanged: number; total: number }
  quality: { baselineMissingRate: number; currentMissingRate: number; baselineDuplicateRate: number; currentDuplicateRate: number }
  recentFindings: Finding[]
}

const severityOrder: Severity[] = ['critical', 'warning', 'informational']

export function getOverviewSummary(result: AnalysisResult): OverviewSummary {
  const findings = { critical: 0, warning: 0, informational: 0 } satisfies Record<Severity, number>
  for (const finding of result.findings) findings[finding.severity] += 1
  const comparison = result.schemaComparison
  return {
    findings,
    schema: { added: comparison.addedColumns.length, removed: comparison.removedColumns.length, typeChanged: comparison.typeChanges.length, orderChanged: comparison.orderChanges.length, total: comparison.totalChanges },
    quality: { baselineMissingRate: averageMissingRate(result.baselineProfile), currentMissingRate: averageMissingRate(result.currentProfile), baselineDuplicateRate: result.baselineProfile.duplicateRate, currentDuplicateRate: result.currentProfile.duplicateRate },
    recentFindings: [...result.findings].sort((a, b) => severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity)).slice(0, 5),
  }
}

function averageMissingRate(profile: AnalysisResult['baselineProfile']): number {
  if (profile.columns.length === 0) return 0
  return profile.columns.reduce((total, column) => total + column.missingRate, 0) / profile.columns.length
}
