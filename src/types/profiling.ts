import type { ColumnType } from './column'

export interface NumericStatistics {
  min: number
  max: number
  mean: number
  median: number
  q1: number
  q3: number
  standardDeviation: number
}

export interface ColumnProfile {
  name: string
  type: ColumnType
  totalValues: number
  missingCount: number
  missingRate: number
  uniqueCount: number
  duplicateCount: number
  statistics?: NumericStatistics
}

export interface DatasetProfile {
  rowCount: number
  columnCount: number
  duplicateRows: number
  duplicateExcessRows: number
  duplicateRate: number
  columns: ColumnProfile[]
}
