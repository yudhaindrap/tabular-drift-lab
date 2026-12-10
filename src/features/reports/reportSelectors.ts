import type { AnalysisResult } from '../../types/analysis'

export interface ReportPayload {
  generatedAt: string
  baseline: { fileName: string; rows: number; columns: number }
  current: { fileName: string; rows: number; columns: number }
  schema: AnalysisResult['schemaComparison']
  profiles: { baseline: AnalysisResult['baselineProfile']; current: AnalysisResult['currentProfile'] }
  findings: AnalysisResult['findings']
}

export function getReportPayload(result: AnalysisResult, generatedAt = new Date().toISOString()): ReportPayload {
  return { generatedAt, baseline: { fileName: result.baseline.fileName, rows: result.baseline.rowCount, columns: result.baseline.columnCount }, current: { fileName: result.current.fileName, rows: result.current.rowCount, columns: result.current.columnCount }, schema: result.schemaComparison, profiles: { baseline: result.baselineProfile, current: result.currentProfile }, findings: result.findings }
}

export function serializeReportJson(result: AnalysisResult, generatedAt?: string): string { return JSON.stringify(getReportPayload(result, generatedAt), null, 2) }

export function serializeReportHtml(result: AnalysisResult, generatedAt?: string): string {
  const report = getReportPayload(result, generatedAt)
  const findings = report.findings.length ? report.findings.map((finding) => `<li><strong>${escapeHtml(finding.severity)}</strong> — ${escapeHtml(finding.title)}: ${escapeHtml(finding.description)}</li>`).join('') : '<li>No findings detected.</li>'
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Tabular Drift Report</title><style>body{font-family:Arial,sans-serif;color:#151a2c;max-width:900px;margin:40px auto;line-height:1.5}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f2f3f7}</style></head><body><h1>Tabular Drift Report</h1><p>Generated: ${escapeHtml(report.generatedAt)}</p><h2>Datasets</h2><table><thead><tr><th></th><th>Baseline</th><th>Current</th></tr></thead><tbody><tr><th>File</th><td>${escapeHtml(report.baseline.fileName)}</td><td>${escapeHtml(report.current.fileName)}</td></tr><tr><th>Rows</th><td>${report.baseline.rows}</td><td>${report.current.rows}</td></tr><tr><th>Columns</th><td>${report.baseline.columns}</td><td>${report.current.columns}</td></tr></tbody></table><h2>Schema changes</h2><p>${report.schema.totalChanges} total changes</p><h2>Findings</h2><ul>${findings}</ul></body></html>`
}

function escapeHtml(value: string): string { return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;') }

