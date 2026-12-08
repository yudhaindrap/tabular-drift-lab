import type {
  AnalysisResult,
  Finding,
  SchemaChange,
  Severity,
} from "../../types/analysis";
import type { ColumnType } from "../../types/column";

export interface SchemaSummary {
  baselineColumns: number;
  currentColumns: number;
  added: number;
  removed: number;
  typeChanged: number;
  orderChanged: number;
  total: number;
}
export interface SchemaTableRow {
  column: string;
  baselineType?: ColumnType;
  currentType?: ColumnType;
  status: "unchanged" | "added" | "removed" | "changed" | "order-changed";
  severity?: Severity;
}
export interface SchemaChangeDetail {
  change: SchemaChange;
  finding?: Finding;
}

export function getSchemaSummary(result: AnalysisResult): SchemaSummary {
  const comparison = result.schemaComparison;
  return {
    baselineColumns: result.baseline.columnCount,
    currentColumns: result.current.columnCount,
    added: comparison.addedColumns.length,
    removed: comparison.removedColumns.length,
    typeChanged: comparison.typeChanges.length,
    orderChanged: comparison.orderChanges.length,
    total: comparison.totalChanges,
  };
}

export function getSchemaChanges(result: AnalysisResult): SchemaTableRow[] {
  const changes = result.schemaComparison.changes;
  const baselineTypes = new Map(
    result.baselineProfile.columns.map((column) => [column.name, column.type]),
  );
  const currentTypes = new Map(
    result.currentProfile.columns.map((column) => [column.name, column.type]),
  );
  const columns = [
    ...new Set([...result.baseline.columns, ...result.current.columns]),
  ];
  return columns.map((column) => {
    const change = changes.find((item) => item.column === column);
    const kinds = changes
      .filter((item) => item.column === column)
      .map((item) => item.kind);
    const status = kinds.includes("type-changed")
      ? "changed"
      : kinds.includes("added")
        ? "added"
        : kinds.includes("removed")
          ? "removed"
          : kinds.includes("order-changed")
            ? "order-changed"
            : "unchanged";
    return {
      column,
      baselineType: baselineTypes.get(column),
      currentType: currentTypes.get(column),
      status,
      severity: change ? getSchemaFinding(result, change)?.severity : undefined,
    };
  });
}

export function getSchemaFindings(
  result: AnalysisResult,
): SchemaChangeDetail[] {
  return result.schemaComparison.changes.map((change) => ({
    change,
    finding: getSchemaFinding(result, change),
  }));
}

function getSchemaFinding(
  result: AnalysisResult,
  change: SchemaChange,
): Finding | undefined {
  return (
    result.findings.find(
      (finding) => finding.id === `schema-${change.kind}-${change.column}`,
    ) ??
    result.findings.find(
      (finding) =>
        finding.evidence.column === change.column &&
        finding.evidence.kind === change.kind,
    )
  );
}
