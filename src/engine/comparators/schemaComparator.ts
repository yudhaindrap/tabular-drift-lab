import type { ParsedDataset } from '../../types/dataset'
import type { SchemaChange, SchemaComparisonResult } from '../../types/analysis'
import { inferColumnTypes } from '../profiler/typeInference'

export function compareSchemas(baseline: ParsedDataset, current: ParsedDataset): SchemaComparisonResult {
  const baselineTypes = inferColumnTypes(baseline.columns, baseline.rows)
  const currentTypes = inferColumnTypes(current.columns, current.rows)
  const baselineSet = new Set(baseline.columns)
  const currentSet = new Set(current.columns)
  const changes: SchemaChange[] = []
  const addedColumns = current.columns.filter((column) => !baselineSet.has(column))
  const removedColumns = baseline.columns.filter((column) => !currentSet.has(column))
  for (const column of addedColumns) changes.push({ column, kind: 'added', currentType: currentTypes[column].type })
  for (const column of removedColumns) changes.push({ column, kind: 'removed', baselineType: baselineTypes[column].type })
  for (const column of baseline.columns) if (currentSet.has(column) && baselineTypes[column].type !== currentTypes[column].type) changes.push({ column, kind: 'type-changed', baselineType: baselineTypes[column].type, currentType: currentTypes[column].type })
  const sharedBaseline = baseline.columns.filter((column) => currentSet.has(column))
  const sharedCurrent = current.columns.filter((column) => baselineSet.has(column))
  const orderChanges: SchemaChange[] = []
  for (const column of sharedBaseline) if (sharedBaseline.indexOf(column) !== sharedCurrent.indexOf(column)) orderChanges.push({ column, kind: 'order-changed' })
  changes.push(...orderChanges)
  const typeChanges = changes.filter((change) => change.kind === 'type-changed')
  return { changes, addedColumns, removedColumns, typeChanges, orderChanges, totalChanges: changes.length }
}
