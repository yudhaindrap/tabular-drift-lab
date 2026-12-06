import type { ColumnType, TypeInferenceResult } from '../../types/column'

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/
const NUMBER_PATTERN = /^[-+]?(?:\d+\.\d+|\d+|\.\d+)$/

function isDate(value: string): boolean {
  return ISO_DATE_PATTERN.test(value) && !Number.isNaN(Date.parse(value))
}

function isNumber(value: string): boolean {
  return NUMBER_PATTERN.test(value) && !/^[-+]?0\d+$/.test(value)
}

export function inferColumnType(values: string[]): TypeInferenceResult {
  const nonEmptyValues = values.filter((value) => value.trim().length > 0)
  if (nonEmptyValues.length === 0) return { type: 'unknown', nonEmptyCount: 0, evidence: 'All values are empty.' }

  const normalized = nonEmptyValues.map((value) => value.trim().toLowerCase())
  if (normalized.every((value) => value === 'true' || value === 'false')) {
    return { type: 'boolean', nonEmptyCount: nonEmptyValues.length, evidence: 'Every non-empty value is true or false.' }
  }
  if (nonEmptyValues.every(isNumber)) {
    return { type: 'number', nonEmptyCount: nonEmptyValues.length, evidence: 'Every non-empty value matches a numeric format.' }
  }
  if (nonEmptyValues.every(isDate)) {
    return { type: 'date', nonEmptyCount: nonEmptyValues.length, evidence: 'Every non-empty value matches an ISO date format.' }
  }
  return { type: 'string', nonEmptyCount: nonEmptyValues.length, evidence: 'Values do not share a stricter supported type.' }
}

export function inferColumnTypes(columns: string[], rows: Record<string, string>[]): Record<string, TypeInferenceResult> {
  return Object.fromEntries(columns.map((column) => [column, inferColumnType(rows.map((row) => row[column] ?? ''))]))
}

export function isSupportedColumnType(type: ColumnType): boolean {
  return ['number', 'boolean', 'date', 'string', 'unknown'].includes(type)
}
