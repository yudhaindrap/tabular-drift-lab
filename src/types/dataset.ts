export type RawRow = Record<string, string>

export interface ParsedDataset {
  fileName: string
  columns: string[]
  rows: RawRow[]
  rowCount: number
  columnCount: number
}

export interface DatasetInput {
  name: string
  content: string
}
