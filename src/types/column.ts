export type ColumnType = 'number' | 'boolean' | 'date' | 'string' | 'unknown'

export interface TypeInferenceResult {
  type: ColumnType
  nonEmptyCount: number
  evidence: string
}

export interface ColumnDefinition {
  name: string
  index: number
  inferredType: ColumnType
  inference: TypeInferenceResult
}
