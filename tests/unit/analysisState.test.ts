import { describe, expect, it } from 'vitest'
import { analysisReducer, initialAnalysisState } from '../../src/types/analysisState'
import type { AnalysisResult } from '../../src/types/analysis'

const result = {} as AnalysisResult

describe('analysis state reducer', () => {
  it('starts idle without a result or error', () => {
    expect(initialAnalysisState).toEqual({ status: 'idle', result: null, error: null })
  })

  it('clears previous data when analysis starts', () => {
    expect(analysisReducer({ status: 'success', result, error: null }, { type: 'start' })).toEqual({ status: 'analyzing', result: null, error: null })
  })

  it('stores successful results and errors exclusively', () => {
    expect(analysisReducer(initialAnalysisState, { type: 'success', result })).toEqual({ status: 'success', result, error: null })
    expect(analysisReducer(initialAnalysisState, { type: 'error', error: 'Analysis failed.' })).toEqual({ status: 'error', result: null, error: 'Analysis failed.' })
  })

  it('resets success and error states to idle', () => {
    expect(analysisReducer({ status: 'success', result, error: null }, { type: 'reset' })).toEqual(initialAnalysisState)
    expect(analysisReducer({ status: 'error', result: null, error: 'failed' }, { type: 'reset' })).toEqual(initialAnalysisState)
  })
})
