import type { ThresholdConfig } from '../../types/thresholds'

export const DEFAULT_THRESHOLDS: ThresholdConfig = {
  missingRateIncrease: { warning: 5, critical: 20 },
  duplicateRateIncrease: { warning: 5, critical: 20 },
  schema: { addedColumn: 'informational', removedColumn: 'warning', typeChanged: 'warning', orderChanged: 'informational' },
}
