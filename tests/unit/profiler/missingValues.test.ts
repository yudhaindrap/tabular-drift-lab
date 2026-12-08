import { describe, expect, it } from 'vitest'
import { countMissingValues, missingRate } from '../../../src/engine/profiler/missingValues'

describe('missing values', () => {
  it('counts empty and whitespace-only values but not zero or false', () => expect(countMissingValues(['', '  ', '0', 'false'])).toBe(2))
  it('calculates a percentage safely', () => expect(missingRate(2, 100)).toBe(2))
})
