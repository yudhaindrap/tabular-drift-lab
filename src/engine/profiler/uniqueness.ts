export function uniqueValues(values: string[]): string[] {
  return [...new Set(values.filter((value) => value.trim().length > 0))]
}

export function uniqueCount(values: string[]): number {
  return uniqueValues(values).length
}
