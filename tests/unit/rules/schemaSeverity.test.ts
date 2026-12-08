import { expect, it } from 'vitest'
import { schemaChangeFinding } from '../../../src/engine/rules/schemaSeverity'
import { DEFAULT_THRESHOLDS } from '../../../src/engine/rules/defaultThresholds'

it.each([['added', 'informational'], ['removed', 'warning'], ['type-changed', 'warning'], ['order-changed', 'informational']] as const)('maps %s to %s', (kind, severity) => expect(schemaChangeFinding({ column: 'value', kind }, DEFAULT_THRESHOLDS.schema).severity).toBe(severity))
