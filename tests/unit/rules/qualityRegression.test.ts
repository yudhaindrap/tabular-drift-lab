import { describe, expect, it } from 'vitest'
import { createRateRegressionFinding, evaluateRateRegression } from '../../../src/engine/rules/qualityRegression'
import { DEFAULT_THRESHOLDS } from '../../../src/engine/rules/defaultThresholds'

describe('quality regression rules', () => { it.each([[3, 'informational'], [5, 'warning'], [10, 'warning'], [20, 'critical'], [25, 'critical']] as const)('classifies increase %s as %s', (increase, severity) => expect(evaluateRateRegression(0, increase, DEFAULT_THRESHOLDS.missingRateIncrease)?.severity).toBe(severity)); it('ignores decreases', () => expect(evaluateRateRegression(10, 5, DEFAULT_THRESHOLDS.missingRateIncrease)).toBeNull()); it('creates evidence in percentage points', () => expect(createRateRegressionFinding('missing', 2, 15, DEFAULT_THRESHOLDS.missingRateIncrease)).toMatchObject({ severity: 'warning', evidence: { increase: 13 } })) })
