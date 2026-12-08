import { describe, expect, it } from 'vitest'
import { duplicateExcessRows, duplicateRate } from '../../../src/engine/profiler/duplicates'

describe('duplicate detection', () => {
  it('counts only repeated rows after the first occurrence', () => expect(duplicateExcessRows([{ id: '1', value: 'x' }, { id: '1', value: 'x' }, { id: '2', value: 'x' }], ['id', 'value'])).toBe(1))
  it('calculates duplicate rate', () => expect(duplicateRate(1, 4)).toBe(25))
})
