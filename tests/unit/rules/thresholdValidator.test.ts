import { describe, expect, it } from 'vitest'
import { DEFAULT_THRESHOLDS } from '../../../src/engine/rules/defaultThresholds'
import { validateThresholdConfig } from '../../../src/engine/rules/thresholdValidator'

describe('threshold validation', () => { it('accepts defaults', () => expect(validateThresholdConfig(DEFAULT_THRESHOLDS)).toEqual(DEFAULT_THRESHOLDS)); it.each([{ warning: 20, critical: 5 }, { warning: -1, critical: 5 }, { warning: 5, critical: 101 }])('rejects invalid rates', (rate) => expect(() => validateThresholdConfig({ ...DEFAULT_THRESHOLDS, missingRateIncrease: rate })).toThrow()) })
