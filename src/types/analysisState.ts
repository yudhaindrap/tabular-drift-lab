import type { AnalysisResult } from './analysis'

export type AnalysisState =
  | { status: 'idle'; result: null; error: null }
  | { status: 'analyzing'; result: null; error: null }
  | { status: 'success'; result: AnalysisResult; error: null }
  | { status: 'error'; result: null; error: string }

export const initialAnalysisState: AnalysisState = { status: 'idle', result: null, error: null }

export type AnalysisAction =
  | { type: 'start' }
  | { type: 'success'; result: AnalysisResult }
  | { type: 'error'; error: string }
  | { type: 'reset' }

export function analysisReducer(_state: AnalysisState, action: AnalysisAction): AnalysisState {
  if (action.type === 'start') return { status: 'analyzing', result: null, error: null }
  if (action.type === 'success') return { status: 'success', result: action.result, error: null }
  if (action.type === 'error') return { status: 'error', result: null, error: action.error }
  return initialAnalysisState
}
