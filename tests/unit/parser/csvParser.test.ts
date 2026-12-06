import { describe, expect, it } from 'vitest'
import { parseCsv } from '../../../src/engine/parser/csvParser'
import { CsvValidationError } from '../../../src/engine/parser/csvValidator'

describe('parseCsv', () => {
  it('parses headers and preserves raw values as strings', () => {
    const dataset = parseCsv({ name: 'sensor.csv', content: 'id,value,active\n1,0,false\n2,4.5,true' })
    expect(dataset.columns).toEqual(['id', 'value', 'active'])
    expect(dataset.rows).toEqual([{ id: '1', value: '0', active: 'false' }, { id: '2', value: '4.5', active: 'true' }])
    expect(dataset.rowCount).toBe(2)
  })

  it('rejects an empty CSV', () => {
    expect(() => parseCsv({ name: 'empty.csv', content: '  ' })).toThrow('CSV file is empty.')
  })

  it('rejects CSV without data rows', () => {
    expect(() => parseCsv({ name: 'header.csv', content: 'id,value' })).toThrow('at least one data row')
  })

  it('rejects inconsistent row widths', () => {
    expect(() => parseCsv({ name: 'broken.csv', content: 'id,value\n1,2\n3' })).toThrow(CsvValidationError)
  })

  it('rejects duplicate headers', () => {
    expect(() => parseCsv({ name: 'duplicate.csv', content: 'id,id\n1,2' })).toThrow('duplicate header')
  })

  it('trims headers but not raw values', () => {
    const dataset = parseCsv({ name: 'spaces.csv', content: ' id , label \n1,  keep spaces  ' })
    expect(dataset.columns).toEqual(['id', 'label'])
    expect(dataset.rows[0]).toEqual({ id: '1', label: '  keep spaces  ' })
  })
})
