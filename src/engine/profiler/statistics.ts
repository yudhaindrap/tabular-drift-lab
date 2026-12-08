import type { NumericStatistics } from '../../types/profiling'

function quantile(sorted: number[], probability: number): number {
  if (sorted.length === 0) return 0
  const position = (sorted.length - 1) * probability
  const lower = Math.floor(position)
  const upper = Math.ceil(position)
  if (lower === upper) return sorted[lower]
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower)
}

export function numericStatistics(values: string[]): NumericStatistics | undefined {
  const numbers = values.filter((value) => value.trim().length > 0).map((value) => Number(value.trim())).filter((value) => Number.isFinite(value)).sort((a, b) => a - b)
  if (numbers.length === 0) return undefined
  const mean = numbers.reduce((sum, value) => sum + value, 0) / numbers.length
  const variance = numbers.reduce((sum, value) => sum + (value - mean) ** 2, 0) / numbers.length
  const q1 = quantile(numbers, 0.25)
  const q3 = quantile(numbers, 0.75)
  return { min: numbers[0], max: numbers[numbers.length - 1], mean, median: quantile(numbers, 0.5), q1, q3, iqr: q3 - q1, standardDeviation: Math.sqrt(variance) }
}
