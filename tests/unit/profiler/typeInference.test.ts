import { describe, expect, it } from 'vitest'
import { inferColumnType } from '../../../src/engine/profiler/typeInference'

describe('inferColumnType', () => {
  it('recognizes numbers including negative and decimal values', () => {
    expect(inferColumnType(['28.5', '30', '-5']).type).toBe('number')
  })

  it('recognizes booleans without treating 0 and 1 as booleans', () => {
    expect(inferColumnType(['true', 'false', 'TRUE']).type).toBe('boolean')
    expect(inferColumnType(['0', '1']).type).toBe('number')
  })

  it('recognizes ISO dates only', () => {
    expect(inferColumnType(['2026-12-06', '2026-12-07']).type).toBe('date')
    expect(inferColumnType(['01/02/2026', '02/02/2026']).type).toBe('string')
  })

  it('keeps identifiers with leading zeroes as strings', () => {
    expect(inferColumnType(['00123', '00456']).type).toBe('string')
  })

  it('ignores missing values and returns unknown for all-missing columns', () => {
    expect(inferColumnType(['', '  ', '42']).type).toBe('number')
    expect(inferColumnType(['', '   '])).toMatchObject({ type: 'unknown', nonEmptyCount: 0 })
  })

  it('returns evidence for the inferred type', () => {
    expect(inferColumnType(['active', 'offline']).evidence).toContain('stricter')
  })
})
