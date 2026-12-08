import { describe, expect, it } from 'vitest'
import { numericStatistics } from '../../../src/engine/profiler/statistics'

describe('numericStatistics', () => {
  it('calculates population statistics with linear quantiles', () => {
    expect(numericStatistics(['1', '2', '3', '4'])).toEqual({ min: 1, max: 4, mean: 2.5, median: 2.5, q1: 1.75, q3: 3.25, iqr: 1.5, standardDeviation: Math.sqrt(1.25) })
  })
  it('ignores empty, invalid, NaN, and Infinity values', () => expect(numericStatistics(['', 'bad', 'NaN', 'Infinity', '5'])?.mean).toBe(5))
  it('returns undefined without valid numbers', () => expect(numericStatistics(['', 'nope'])).toBeUndefined())
})
