import { expect, it } from 'vitest'
import { categoricalDistribution } from '../../../src/engine/profiler/distribution'

it('returns category frequencies excluding missing values', () => { const result = categoricalDistribution(['active', 'active', 'inactive', '']); expect(result[0]).toMatchObject({ value: 'active', count: 2 }); expect(result[0].percentage).toBeCloseTo(200 / 3); expect(result[1]).toMatchObject({ value: 'inactive', count: 1 }); expect(result[1].percentage).toBeCloseTo(100 / 3) })
