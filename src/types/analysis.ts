export type Severity = 'informational' | 'warning' | 'critical'

export interface Finding {
  id: string
  severity: Severity
  title: string
  description: string
  evidence: Record<string, string | number>
  recommendation?: string
}

export interface SchemaChange {
  column: string
  kind: 'added' | 'removed' | 'type-changed' | 'order-changed'
  baselineType?: string
  currentType?: string
}

export interface SchemaComparisonResult {
  changes: SchemaChange[]
  addedColumns: string[]
  removedColumns: string[]
  typeChanges: SchemaChange[]
  orderChanges: SchemaChange[]
  totalChanges: number
}

export interface AnalysisResult {
  baseline: import('./dataset').ParsedDataset
  current: import('./dataset').ParsedDataset
  findings: Finding[]
  schemaChanges: SchemaChange[]
}
