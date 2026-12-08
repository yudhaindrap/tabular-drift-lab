import { expect, it } from 'vitest'
import { uniqueCount, uniqueValues } from '../../../src/engine/profiler/uniqueness'

it('counts distinct non-missing raw values', () => { expect(uniqueValues(['a', 'a', '', 'b'])).toEqual(['a', 'b']); expect(uniqueCount(['a', 'a', '', 'b'])).toBe(2) })
