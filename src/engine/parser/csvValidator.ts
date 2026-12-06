export class CsvValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CsvValidationError'
  }
}

export function validateHeaders(headers: string[] | undefined): string[] {
  if (!headers || headers.length === 0) {
    throw new CsvValidationError('CSV must contain a header row.')
  }

  const normalized = headers.map((header) => header.trim())
  if (normalized.some((header) => header.length === 0)) {
    throw new CsvValidationError('CSV headers cannot be empty.')
  }

  const duplicates = normalized.filter((header, index) => normalized.indexOf(header) !== index)
  if (duplicates.length > 0) {
    throw new CsvValidationError(`CSV contains duplicate header: ${duplicates[0]}`)
  }

  return normalized
}
