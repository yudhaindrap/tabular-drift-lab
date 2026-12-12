# Tabular Drift Lab

> Open-source dataset quality and drift analyzer.

Tabular Drift Lab compares two CSV dataset versions, surfaces schema and quality changes, highlights distribution drift, and produces shareable reports. It is privacy-first: files are parsed and analyzed locally in the browser and are never uploaded to a backend.

## Current status

The core analysis and Reports & Export milestone are implemented. The repository is currently preparing for the first public release (`v0.1.0`). Manual browser verification and future performance work remain release-planning tasks.

## Features

- Upload baseline and current CSV files
- Dataset preview and profiling
- Schema comparison for added, removed, type-changed, and reordered columns
- Missing-value and duplicate detection
- Quality regression findings with critical, warning, and informational severity
- Numeric statistics and categorical distribution profiling
- Descriptive distribution comparison and drift indicators (not formal statistical tests)
- Numeric statistics including Q1, Q3, and IQR; outlier candidates are not extracted or displayed in the current version
- JSON report export
- Escaped HTML report export
- Print-friendly A4 report with browser Print / Save as PDF support
- Synthetic example datasets for local demos

## Requirements

- Node.js 18 or newer
- npm
- A modern browser with JavaScript enabled

## Installation and development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, then upload two CSV files from the Overview page.

### Demo datasets

Synthetic datasets are included in [`public/examples`](./public/examples):

- [`environmental-baseline.csv`](./public/examples/environmental-baseline.csv)
- [`environmental-current.csv`](./public/examples/environmental-current.csv)

The current dataset intentionally includes an added column, missing values, and quality changes so the analysis produces useful findings.

## Production build and preview

```bash
npm run build
npm run preview
```

Use the preview server to verify the production bundle locally before deployment.

## Testing and quality checks

```bash
npm test
npm run lint
npm run build
git diff --check
```

The test suite covers analysis behavior, report payload generation, JSON serialization, HTML escaping, and print stylesheet contracts. Browser-only behavior such as the native print dialog, Save as PDF, popup permissions, and responsive layout should also be checked manually.

## Using Reports

After analyzing both datasets, open **Reports** to review the comparison summary and findings. The page provides:

- **Download JSON** — structured report payload containing metadata, profiles, schema comparison, and findings.
- **Download HTML** — standalone escaped HTML report.
- **Print / PDF** — opens the same HTML report in a new tab and invokes the browser print dialog. Select A4 portrait or **Save as PDF** in the browser.

If the print tab does not open, allow pop-ups for the local application and try again.

## Privacy and security

No backend, account, or network upload is required. Dataset contents remain in the user's browser during parsing and analysis. User-controlled values inserted into HTML reports are escaped before rendering; report data is not placed into executable JavaScript contexts.

## Project structure

- `src/components` — reusable UI components
- `src/features` — user-facing feature modules and selectors
- `src/engine` — parsing, profiling, comparison, and analysis algorithms
- `src/hooks` — application state and analysis orchestration
- `src/types` — shared domain types
- `src/utils` — browser utilities such as report printing
- `public/examples` — synthetic demonstration datasets
- `tests` — unit and integration tests

## Documentation

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — application boundaries and data flow
- [`docs/ALGORITHMS.md`](./docs/ALGORITHMS.md) — profiling, comparison, and drift methodology
- [`docs/ROADMAP.md`](./docs/ROADMAP.md) — release status and future work
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — development and pull request workflow
- [`SECURITY.md`](./SECURITY.md) — data handling and vulnerability reporting
- [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) — community expectations

## Roadmap

Milestones 1–4 and performance, Web Worker evaluation, application testing, and documentation for 5.1–5.4 are complete. Public deployment (5.5) and the GitHub `v0.1.0` release (5.6) remain pending. See [`docs/ROADMAP.md`](./docs/ROADMAP.md) for details.

## License

MIT

See [`LICENSE`](./LICENSE) if present, or the repository license metadata for the applicable terms.

## Contributing

Bug reports, usability feedback, documentation improvements, and pull requests are welcome. Please include reproduction steps and run the test, lint, and build checks before submitting changes.
