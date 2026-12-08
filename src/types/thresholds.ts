import type { Severity } from './analysis'

export interface RateIncreaseThreshold {
  warning: number
  critical: number
}

export interface SchemaSeverityConfig {
  addedColumn: Severity
  removedColumn: Severity
  typeChanged: Severity
  orderChanged: Severity
}

export interface ThresholdConfig {
  missingRateIncrease: RateIncreaseThreshold
  duplicateRateIncrease: RateIncreaseThreshold
  schema: SchemaSeverityConfig
}
