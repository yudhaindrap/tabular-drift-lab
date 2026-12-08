import { useRef, useState, type DragEvent } from 'react'
import { ArrowRight, BarChart3, CheckCircle2, UploadCloud } from 'lucide-react'
import { parseCsv } from '../engine/parser/csvParser'
import { inferColumnTypes } from '../engine/profiler/typeInference'
import type { ParsedDataset } from '../types/dataset'
import type { TypeInferenceResult } from '../types/column'

type Slot = 'baseline' | 'current'
type Loaded = { parsed: ParsedDataset; size: number; types: Record<string, TypeInferenceResult> }

export interface DatasetImportProps {
  onDatasetsChange: (baseline: ParsedDataset | null, current: ParsedDataset | null) => void
  onAnalyze: (baseline: ParsedDataset, current: ParsedDataset) => void
  analyzing: boolean
}

export function DatasetImport({ onDatasetsChange, onAnalyze, analyzing }: DatasetImportProps) {
  const [files, setFiles] = useState<Partial<Record<Slot, Loaded>>>({})
  const [errors, setErrors] = useState<Partial<Record<Slot, string>>>({})
  async function load(slot: Slot, file: File) {
    try { const parsed = parseCsv({ name: file.name, content: await file.text() }); const loaded = { parsed, size: file.size, types: inferColumnTypes(parsed.columns, parsed.rows) }; setFiles((old) => ({ ...old, [slot]: loaded })); setErrors((old) => ({ ...old, [slot]: undefined })); onDatasetsChange(slot === 'baseline' ? parsed : files.baseline?.parsed ?? null, slot === 'current' ? parsed : files.current?.parsed ?? null) }
    catch (error) { setErrors((old) => ({ ...old, [slot]: error instanceof Error ? error.message : 'Unable to parse CSV.' })); setFiles((old) => { const next = { ...old }; delete next[slot]; return next }); onDatasetsChange(slot === 'baseline' ? null : files.baseline?.parsed ?? null, slot === 'current' ? null : files.current?.parsed ?? null) }
  }
  const ready = files.baseline && files.current
  return <><section className="upload-grid"><UploadCard slot="baseline" label="Baseline dataset" hint="The reference version" loaded={files.baseline} error={errors.baseline} load={load} /><div className="compare-arrow"><ArrowRight size={18} /></div><UploadCard slot="current" label="Current dataset" hint="The version to inspect" loaded={files.current} error={errors.current} load={load} /></section>{files.baseline && <Preview title="Baseline preview" data={files.baseline} />}{files.current && <Preview title="Current preview" data={files.current} />}{ready && <button className="analyze-button" disabled={analyzing} onClick={() => onAnalyze(files.baseline!.parsed, files.current!.parsed)}><BarChart3 size={16} /> {analyzing ? 'Analyzing datasets…' : 'Analyze datasets'} <ArrowRight size={15} /></button>}</>
}
function UploadCard({ slot, label, hint, loaded, error, load }: { slot: Slot; label: string; hint: string; loaded?: Loaded; error?: string; load: (slot: Slot, file: File) => void }) { const ref = useRef<HTMLInputElement>(null); const accept = (file?: File) => { if (file?.name.toLowerCase().endsWith('.csv')) load(slot, file) }; return <div className={`upload-card ${loaded ? 'uploaded' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={(event: DragEvent<HTMLDivElement>) => { event.preventDefault(); accept(event.dataTransfer.files[0]) }}><input ref={ref} hidden type="file" accept=".csv,text/csv" onChange={(event) => accept(event.target.files?.[0])} /><div className="upload-icon">{loaded ? <CheckCircle2 size={22} /> : <UploadCloud size={22} />}</div><div className="upload-text"><h3>{loaded?.parsed.fileName ?? label}</h3><p>{loaded ? `${loaded.parsed.rowCount} rows · ${loaded.parsed.columnCount} columns · ${formatBytes(loaded.size)}` : hint}</p></div><button className="choose-button" onClick={() => ref.current?.click()}>{loaded ? 'Replace' : 'Choose CSV'} <ArrowRight size={15} /></button><div className="drop-hint">{error ? <span className="error-text">{error}</span> : loaded ? <span className="success-text">Parsing successful</span> : 'or drop a file here'}</div></div> }
function Preview({ title, data }: { title: string; data: Loaded }) { return <section className="preview-card"><div className="preview-heading"><div><p className="eyebrow">{title}</p><h3>{data.parsed.fileName}</h3></div><span className="success-text">Success · {formatBytes(data.size)}</span></div><div className="table-scroll"><table><thead><tr>{data.parsed.columns.map((column) => <th key={column}>{column}<small>{data.types[column].type}</small></th>)}</tr></thead><tbody>{data.parsed.rows.slice(0, 10).map((row, index) => <tr key={index}>{data.parsed.columns.map((column) => <td key={column}>{row[column] || <span className="empty-value">—</span>}</td>)}</tr>)}</tbody></table></div><p className="preview-foot">Showing {Math.min(10, data.parsed.rowCount)} of {data.parsed.rowCount} rows</p></section> }
function formatBytes(size: number) { return size < 1024 ? `${size} B` : `${(size / 1024).toFixed(1)} KB` }
