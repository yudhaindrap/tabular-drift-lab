import { FileSearch } from 'lucide-react'
import { getSchemaChanges, getSchemaFindings, getSchemaSummary } from './schemaSelectors'
import type { ParsedDataset } from '../../types/dataset'
import type { useAnalysis } from '../../hooks/useAnalysis'

interface SchemaViewProps {
  analysis: ReturnType<typeof useAnalysis>
  datasets: { baseline: ParsedDataset | null; current: ParsedDataset | null }
}

export function SchemaView({ analysis, datasets }: SchemaViewProps) {
  if (analysis.status === 'analyzing') return <div className="empty-view"><h2>Analyzing schema…</h2><p>Please wait while the uploaded datasets are compared.</p></div>
  if (analysis.status === 'error') return <div className="empty-view error-text"><h2>Schema analysis failed</h2><p>{analysis.error}</p></div>
  if (analysis.status !== 'success') return <div className="empty-view"><FileSearch size={40} /><h2>Schema analysis</h2><p>{datasets.baseline && datasets.current ? 'Analyze both datasets from Overview to view schema changes.' : 'Upload a baseline and current CSV from Overview to populate this view.'}</p></div>
  const summary = getSchemaSummary(analysis.result)
  const rows = getSchemaChanges(analysis.result)
  const details = getSchemaFindings(analysis.result)
  return <section className="schema-results"><div className="summary-grid"><SummaryCard label="BASELINE COLUMNS" name="Original schema" value={summary.baselineColumns} detail="columns" /><SummaryCard label="CURRENT COLUMNS" name="Latest schema" value={summary.currentColumns} detail="columns" /><SummaryCard label="TOTAL CHANGES" name="Schema changes" value={summary.total} detail={`${summary.added} added · ${summary.removed} removed`} /></div><section className="result-card"><p className="eyebrow">CHANGE SUMMARY</p><p>{summary.added} added · {summary.removed} removed · {summary.typeChanged} type changes · {summary.orderChanged} order changes</p></section>{summary.total === 0 ? <section className="result-card"><h2>Schema identical</h2><p>No structural changes were detected between baseline and current.</p></section> : <><section className="result-card"><p className="eyebrow">SCHEMA COMPARISON</p><div className="table-scroll"><table><thead><tr><th>Column</th><th>Baseline</th><th>Current</th><th>Status</th><th>Severity</th></tr></thead><tbody>{rows.map((row) => <tr key={row.column}><td>{row.column}</td><td>{row.baselineType ?? '—'}</td><td>{row.currentType ?? '—'}</td><td>{row.status}</td><td>{row.severity ?? '—'}</td></tr>)}</tbody></table></div></section><section className="result-card"><p className="eyebrow">DETAILED CHANGES</p>{details.map(({ change, finding }) => <div className="finding-row" key={`${change.kind}-${change.column}`}><b>{finding?.severity ?? 'informational'}</b> {change.column} · {change.kind}{change.baselineType ? ` · ${change.baselineType} → ${change.currentType ?? '—'}` : ''}{finding && <p>{finding.description}</p>}</div>)}</section></>}</section>
}
function SummaryCard({ label, name, value, detail }: { label: string; name: string; value: number; detail: string }) { return <article className="result-card"><p className="eyebrow">{label}</p><h3>{name}</h3><strong className="summary-value">{value}</strong><p>{detail}</p></article> }
