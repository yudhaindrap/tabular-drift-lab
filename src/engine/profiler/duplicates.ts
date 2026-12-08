import type { RawRow } from '../../types/dataset'

export function duplicateExcessRows(rows: RawRow[], columns: string[]): number {
  const seen = new Set<string>()
  let excess = 0
  for (const row of rows) {
    const key = JSON.stringify(columns.map((column) => row[column] ?? ''))
    if (seen.has(key)) excess += 1
    else seen.add(key)
  }
  return excess
}

export function duplicateRate(duplicateExcess: number, totalRows: number): number {
  return totalRows === 0 ? 0 : (duplicateExcess / totalRows) * 100
}
