import { describe, expect, it } from "vitest";
import {
  getSchemaChanges,
  getSchemaFindings,
  getSchemaSummary,
} from "../../src/features/schema/schemaSelectors";
import { analyzeDatasets } from "../../src/engine/analyzeDatasets";
import type { ParsedDataset } from "../../src/types/dataset";

const dataset = (
  fileName: string,
  columns: string[],
  rows: Record<string, string>[],
): ParsedDataset => ({
  fileName,
  columns,
  rows,
  rowCount: rows.length,
  columnCount: columns.length,
});

describe("schema selectors", () => {
  it("summarizes and exposes all schema change kinds with finding severity", () => {
    const result = analyzeDatasets({
      baseline: dataset(
        "base.csv",
        ["a", "b", "old"],
        [{ a: "1", b: "true", old: "x" }],
      ),
      current: dataset(
        "current.csv",
        ["b", "a", "new"],
        [{ b: "1", a: "text", new: "2" }],
      ),
    });
    expect(getSchemaSummary(result)).toMatchObject({
      baselineColumns: 3,
      currentColumns: 3,
      added: 1,
      removed: 1,
      typeChanged: 2,
      orderChanged: 2,
      total: 6,
    });
    expect(
      getSchemaChanges(result).find((row) => row.column === "new"),
    ).toMatchObject({
      status: "added",
      currentType: "number",
      severity: "informational",
    });
    expect(
      getSchemaChanges(result).find((row) => row.column === "a"),
    ).toMatchObject({
      status: "changed",
      baselineType: "number",
      currentType: "string",
    });
    expect(getSchemaFindings(result)).toHaveLength(6);
  });

  it("returns an unchanged table for identical schemas", () => {
    const result = analyzeDatasets({
      baseline: dataset("base.csv", ["a"], [{ a: "1" }]),
      current: dataset("current.csv", ["a"], [{ a: "2" }]),
    });
    expect(getSchemaSummary(result).total).toBe(0);
    expect(getSchemaChanges(result)[0].status).toBe("unchanged");
    expect(getSchemaFindings(result)).toEqual([]);
  });
});
