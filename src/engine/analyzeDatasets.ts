import type { AnalysisResult, Finding } from '../types/analysis'
import type { ParsedDataset } from '../types/dataset'
import type { ThresholdConfig } from '../types/thresholds'
import { compareSchemas } from './comparators/schemaComparator'
import { profileDataset } from './profiler/profileDataset'
import { DEFAULT_THRESHOLDS } from './rules/defaultThresholds'
import { createRateRegressionFinding } from './rules/qualityRegression'
import { schemaChangeFinding } from './rules/schemaSeverity'

export interface AnalyzeDatasetsInput {
  baseline: ParsedDataset
  current: ParsedDataset
  thresholds?: ThresholdConfig
}

export function analyzeDatasets({ baseline, current, thresholds = DEFAULT_THRESHOLDS }: AnalyzeDatasetsInput): AnalysisResult {
  const baselineProfile = profileDataset(baseline)
  const currentProfile = profileDataset(current)
  const schemaComparison = compareSchemas(baseline, current)
  const findings: Finding[] = []

  for (const baselineColumn of baselineProfile.columns) {
    const currentColumn = currentProfile.columns.find((column) => column.name === baselineColumn.name)
    if (!currentColumn) continue
    const finding = createRateRegressionFinding('missing', baselineColumn.missingRate, currentColumn.missingRate, thresholds.missingRateIncrease)
    if (finding) findings.push({ ...finding, id: `missing-rate-regression-${baselineColumn.name}`, title: `${baselineColumn.name}: ${finding.title}`, evidence: { ...finding.evidence, column: baselineColumn.name } })
  }

  const duplicateFinding = createRateRegressionFinding('duplicate', baselineProfile.duplicateRate, currentProfile.duplicateRate, thresholds.duplicateRateIncrease)
  if (duplicateFinding) findings.push(duplicateFinding)
  findings.push(...schemaComparison.changes.map((change) => schemaChangeFinding(change, thresholds.schema)))

  return { baseline, current, baselineProfile, currentProfile, schemaComparison, findings, schemaChanges: schemaComparison.changes }
}
