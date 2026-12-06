import Papa from 'papaparse'
import type { DatasetInput, ParsedDataset, RawRow } from '../../types/dataset'
import { CsvValidationError, validateHeaders } from './csvValidator'

export function parseCsv(input: DatasetInput): ParsedDataset {
  if (input.content.trim().length === 0) {
    throw new CsvValidationError('CSV file is empty.')
  }

  const result = Papa.parse<string[]>(input.content, {
    skipEmptyLines: 'greedy',
  })

  if (result.errors.length > 0) {
    const error = result.errors[0]
    throw new CsvValidationError(`CSV parsing failed on row ${(error.row ?? 0) + 1}: ${error.message}`)
  }

  const [headerRow, ...dataRows] = result.data
  const columns = validateHeaders(headerRow)
  const rows: RawRow[] = dataRows.map((values, rowIndex) => {
    if (values.length !== columns.length) {
      throw new CsvValidationError(`Row ${rowIndex + 2} has ${values.length} fields; expected ${columns.length}.`)
    }

    return Object.fromEntries(columns.map((column, index) => [column, values[index] ?? '']))
  })

  if (rows.length === 0) {
    throw new CsvValidationError('CSV must contain at least one data row.')
  }

  return {
    fileName: input.name,
    columns,
    rows,
    rowCount: rows.length,
    columnCount: columns.length,
  }
}
