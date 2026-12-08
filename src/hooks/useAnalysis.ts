import { useCallback, useReducer, useRef } from 'react'
import { analyzeDatasets } from '../engine/analyzeDatasets'
import type { AnalysisResult } from '../types/analysis'
import type { ParsedDataset } from '../types/dataset'
import type { ThresholdConfig } from '../types/thresholds'
import { analysisReducer, initialAnalysisState, type AnalysisState } from '../types/analysisState'

export interface AnalyzeInput {
  baseline: ParsedDataset
  current: ParsedDataset
  thresholds?: ThresholdConfig
}

export type AnalysisController = AnalysisState & {
  analyze: (input: AnalyzeInput) => Promise<AnalysisResult | null>
  reset: () => void
}

export function useAnalysis(): AnalysisController {
  const [state, dispatch] = useReducer(analysisReducer, initialAnalysisState)
  const requestRef = useRef(0)
  const analyzingRef = useRef(false)

  const reset = useCallback(() => {
    requestRef.current += 1
    analyzingRef.current = false
    dispatch({ type: 'reset' })
  }, [])

  const analyze = useCallback(async (input: AnalyzeInput) => {
    if (analyzingRef.current) return null
    analyzingRef.current = true
    const requestId = ++requestRef.current
    dispatch({ type: 'start' })
    try {
      const result = analyzeDatasets(input)
      if (requestRef.current !== requestId) return null
      dispatch({ type: 'success', result })
      return result
    } catch (error) {
      if (requestRef.current === requestId) dispatch({ type: 'error', error: error instanceof Error ? error.message : 'Analysis failed.' })
      return null
    } finally {
      if (requestRef.current === requestId) analyzingRef.current = false
    }
  }, [])

  return { ...state, analyze, reset }
}
