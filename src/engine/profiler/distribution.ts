import type { CategoryFrequency } from '../../types/profiling'

export function categoricalDistribution(values: string[]): CategoryFrequency[] {
  const nonMissing = values.filter((value) => value.trim().length > 0)
  const counts = new Map<string, number>()
  for (const value of nonMissing) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([value, count]) => ({ value, count, percentage: (count / nonMissing.length) * 100 }))
}
