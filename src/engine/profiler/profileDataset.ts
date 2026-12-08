import type { ParsedDataset } from '../../types/dataset'
import type { ColumnProfile, DatasetProfile } from '../../types/profiling'
import { inferColumnTypes } from './typeInference'
import { countMissingValues, missingRate } from './missingValues'
import { numericStatistics } from './statistics'
import { uniqueCount } from './uniqueness'
import { categoricalDistribution } from './distribution'
import { duplicateExcessRows, duplicateRate } from './duplicates'

export function profileDataset(dataset: ParsedDataset): DatasetProfile {
  const inferred = inferColumnTypes(dataset.columns, dataset.rows)
  const columns: ColumnProfile[] = dataset.columns.map((name) => {
    const values = dataset.rows.map((row) => row[name] ?? '')
    const missingCount = countMissingValues(values)
    const type = inferred[name].type
    const profile: ColumnProfile = { name, type, totalValues: values.length, missingCount, missingRate: missingRate(missingCount, values.length), uniqueCount: uniqueCount(values), duplicateCount: Math.max(0, values.length - uniqueCount(values)) }
    if (type === 'number') profile.statistics = numericStatistics(values)
    if (type === 'string' || type === 'boolean') profile.distribution = categoricalDistribution(values)
    return profile
  })
  const excessDuplicates = duplicateExcessRowsFor(dataset)
  return { datasetName: dataset.fileName, rowCount: dataset.rowCount, columnCount: dataset.columnCount, duplicateRows: excessDuplicates, duplicateExcessRows: excessDuplicates, duplicateRate: duplicateRate(excessDuplicates, dataset.rowCount), columns }
}

function duplicateExcessRowsFor(dataset: ParsedDataset): number {
  return duplicateExcessRows(dataset.rows, dataset.columns)
}
