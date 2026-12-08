import { z } from 'zod'
import type { ThresholdConfig } from '../../types/thresholds'

const rateThreshold = z.object({ warning: z.number().finite().min(0).max(100), critical: z.number().finite().min(0).max(100) }).refine((value) => value.critical > value.warning, { message: 'Critical threshold must be greater than warning threshold.' })
const schemaSeverity = z.enum(['informational', 'warning', 'critical'])
export const thresholdConfigSchema = z.object({ missingRateIncrease: rateThreshold, duplicateRateIncrease: rateThreshold, schema: z.object({ addedColumn: schemaSeverity, removedColumn: schemaSeverity, typeChanged: schemaSeverity, orderChanged: schemaSeverity }) })

export function validateThresholdConfig(config: unknown): ThresholdConfig {
  return thresholdConfigSchema.parse(config)
}
