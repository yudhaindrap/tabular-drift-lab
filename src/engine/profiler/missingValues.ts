export function countMissingValues(values: string[]): number {
  return values.filter((value) => value.trim().length === 0).length
}

export function missingRate(missingCount: number, totalRows: number): number {
  return totalRows === 0 ? 0 : (missingCount / totalRows) * 100
}
