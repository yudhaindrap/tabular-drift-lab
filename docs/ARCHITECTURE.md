# Architecture

Tabular Drift Lab is a React and TypeScript single-page application. It performs CSV parsing and analysis entirely in the browser; there is no application backend or persistence service.

## Runtime flow

1. `DatasetImport` reads user-selected CSV files and Papa Parse converts them into typed parsed datasets.
2. Shared analysis state in `src/hooks/useAnalysis.ts` stores baseline/current datasets, thresholds, and the computed result.
3. `analyzeDatasets` profiles both datasets, compares schemas, and creates quality findings.
4. Profiling infers column types and calculates missing values, uniqueness, duplicates, numeric statistics, Q1, Q3, IQR, and categorical frequencies. IQR is reported as a descriptive metric; the current version does not extract or display outlier candidates.
5. Threshold rules classify quality regressions and schema changes by severity.
6. Feature views consume the shared result through selectors and render Overview, Schema, Quality, Drift, and Reports pages.
7. Report selectors create JSON and escaped standalone HTML; the print utility opens that HTML in a new tab for browser printing or Save as PDF.

## Boundaries

- `src/engine` contains deterministic domain logic and has no UI responsibility.
- `src/features` contains page-level presentation and selectors.
- `src/components` contains reusable UI.
- `src/types` defines shared domain contracts.
- `src/utils` contains browser-specific behavior.

Charting code is lazy-loaded with the relevant views to reduce the initial bundle. Analysis remains on the main thread in `v0.1.0`; a Web Worker is a future option if real-world datasets demonstrate UI blocking.

## Safety invariants

User files remain in browser memory during normal operation. Dataset-controlled strings are escaped before HTML report insertion. New analysis rules should preserve evidence, configurable thresholds, and pure/testable functions.
