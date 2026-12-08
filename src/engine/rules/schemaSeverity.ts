import type { Finding, SchemaChange } from '../../types/analysis'
import type { SchemaSeverityConfig } from '../../types/thresholds'

export function schemaChangeSeverity(change: SchemaChange, config: SchemaSeverityConfig) { return { added: config.addedColumn, removed: config.removedColumn, 'type-changed': config.typeChanged, 'order-changed': config.orderChanged }[change.kind] }
export function schemaChangeFinding(change: SchemaChange, config: SchemaSeverityConfig): Finding { const severity = schemaChangeSeverity(change, config); const title = change.kind === 'type-changed' ? `Column type changed: ${change.column}` : `Column ${change.kind}: ${change.column}`; const evidence: Record<string, string> = { column: change.column, kind: change.kind }; if (change.baselineType) evidence.baselineType = change.baselineType; if (change.currentType) evidence.currentType = change.currentType; return { id: `schema-${change.kind}-${change.column}`, severity, title, description: title, evidence } }
