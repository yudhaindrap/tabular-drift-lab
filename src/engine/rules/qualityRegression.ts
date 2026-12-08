import type { Finding, Severity } from '../../types/analysis'
import type { RateIncreaseThreshold } from '../../types/thresholds'

export interface RateRegression { increase: number; severity: Severity }
export function classifyIncrease(increase: number, threshold: RateIncreaseThreshold): Severity { if (increase >= threshold.critical) return 'critical'; if (increase >= threshold.warning) return 'warning'; return 'informational' }
export function evaluateRateRegression(baselineRate: number, currentRate: number, threshold: RateIncreaseThreshold): RateRegression | null { const increase = currentRate - baselineRate; return increase > 0 ? { increase, severity: classifyIncrease(increase, threshold) } : null }
export function createRateRegressionFinding(metric: 'missing' | 'duplicate', baselineRate: number, currentRate: number, threshold: RateIncreaseThreshold): Finding | null { const result = evaluateRateRegression(baselineRate, currentRate, threshold); if (!result) return null; const label = metric === 'missing' ? 'Missing value rate increased' : 'Duplicate rate increased'; return { id: `${metric}-rate-regression`, severity: result.severity, title: label, description: `${label} by ${result.increase} percentage points.`, evidence: { baselineRate, currentRate, increase: result.increase } } }
