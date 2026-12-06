export type ColumnType = 'number' | 'boolean' | 'date' | 'string' | 'unknown'

export interface ColumnDefinition {
  name: string
  index: number
  inferredType: ColumnType
}
