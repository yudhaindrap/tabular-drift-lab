# Tabular Drift Lab

> Detect dataset changes before they become problems.

Tabular Drift Lab is a privacy-first, open-source web application for comparing tabular datasets, detecting data-quality regressions, and understanding statistical changes. Files are processed locally in the browser.

## Status

Foundation milestone in progress. The dashboard shell and example datasets are ready; CSV parsing and analysis are next.

## Features planned for v0.1.0

- Upload baseline and current CSV files
- Dataset preview and profiling
- Schema comparison
- Missing-value and duplicate detection
- Configurable quality regression thresholds
- Basic drift indicators and IQR outlier candidates
- Evidence-based findings with severity
- JSON and escaped HTML reports

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Privacy

No backend or account is required. Dataset contents remain in the user's browser during analysis.

## Project structure

- `src/features` — user-facing feature modules
- `src/engine` — parsing and analysis algorithms
- `src/types` — shared domain types
- `src/workers` — background processing
- `public/examples` — synthetic demonstration datasets

## License

MIT

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
