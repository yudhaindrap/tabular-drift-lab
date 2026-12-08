import { describe, expect, it } from 'vitest'
import { parseCsv } from '../../../src/engine/parser/csvParser'
import { compareSchemas } from '../../../src/engine/comparators/schemaComparator'

const dataset = (name: string, content: string) => parseCsv({ name, content })

describe('compareSchemas', () => {
  it('returns no changes for identical schemas', () => {
    const baseline = dataset('baseline.csv', 'id,value\n001,1')
    expect(compareSchemas(baseline, dataset('current.csv', 'id,value\n001,2'))).toMatchObject({ totalChanges: 0, addedColumns: [], removedColumns: [], typeChanges: [], orderChanges: [] })
  })
  it('detects added, removed, and changed types', () => {
    const result = compareSchemas(dataset('baseline.csv', 'id,value,old\n001,1,x'), dataset('current.csv', 'id,value,new\n001,text,y'))
    expect(result.addedColumns).toEqual(['new']); expect(result.removedColumns).toEqual(['old']); expect(result.typeChanges).toEqual([{ column: 'value', kind: 'type-changed', baselineType: 'number', currentType: 'string' }]); expect(result.totalChanges).toBe(3)
  })
  it('detects relative order changes', () => expect(compareSchemas(dataset('baseline.csv', 'a,b,c\n1,2,3'), dataset('current.csv', 'b,a,c\n2,1,3')).orderChanges.map((change) => change.column)).toEqual(['a', 'b']))
  it('does not report a reorder when a new column is inserted', () => { const result = compareSchemas(dataset('baseline.csv', 'a,b,c\n1,2,3'), dataset('current.csv', 'a,new,b,c\n1,4,2,3')); expect(result.addedColumns).toEqual(['new']); expect(result.orderChanges).toEqual([]) })
  it('handles all columns being different and preserves raw datasets', () => { const baseline = dataset('baseline.csv', 'a,b\n1,2'); const current = dataset('current.csv', 'c,d\n3,4'); const before = JSON.stringify({ baseline, current }); expect(compareSchemas(baseline, current).totalChanges).toBe(4); expect(JSON.stringify({ baseline, current })).toBe(before) })
})
