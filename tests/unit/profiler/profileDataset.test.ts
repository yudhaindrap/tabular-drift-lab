import { expect, it } from 'vitest'
import { parseCsv } from '../../../src/engine/parser/csvParser'
import { profileDataset } from '../../../src/engine/profiler/profileDataset'

it('profiles a parsed dataset without mutating raw rows', () => {
  const dataset = parseCsv({ name: 'sample.csv', content: 'id,status,value\n001,active,10\n001,active,10\n002,,20' })
  const before = JSON.stringify(dataset.rows)
  const profile = profileDataset(dataset)
  expect(profile).toMatchObject({ datasetName: 'sample.csv', rowCount: 3, duplicateExcessRows: 1 }); expect(profile.duplicateRate).toBeCloseTo(100 / 3)
  expect(profile.columns.find((column) => column.name === 'status')).toMatchObject({ missingCount: 1, uniqueCount: 1, type: 'string' })
  expect(profile.columns.find((column) => column.name === 'value')?.statistics?.mean).toBeCloseTo(40 / 3)
  expect(JSON.stringify(dataset.rows)).toBe(before)
})
