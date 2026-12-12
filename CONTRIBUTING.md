# Contributing

Thank you for helping improve Tabular Drift Lab.

## Workflow

1. Fork and clone the repository.
2. Create a focused branch such as `feat/report-filter` or `fix/parser-error`.
3. Install dependencies with `npm install` (Node.js 18 or newer).
4. Run `npm run dev`, then make a focused change with tests or documentation as appropriate.
5. Open a pull request against `main` with a summary, testing notes, and screenshots for UI changes.

## Structure

`src/components` contains reusable UI; `src/features` contains feature views and selectors; `src/engine` contains parsing, profiling, comparison, and rules; `src/hooks` contains shared state; `src/types` contains domain types; `src/utils` contains browser utilities; `public/examples` contains synthetic CSVs; `tests` contains tests; and `docs` contains project documentation.

## Standards and checks

Follow existing TypeScript and React patterns. Prefer explicit types, small pure engine functions, accessible UI, minimal dependencies, and escaped dataset-controlled HTML. Do not add a backend or upload dataset contents to a service.

Before a pull request, run:

```bash
npm test
npm run lint
npm run build
git diff --check
```

Manually check upload, responsive layouts, report downloads, print/Save as PDF, and lazy-loaded pages when relevant. Use concise imperative Conventional Commit-style messages such as `feat: add schema summary` or `fix: escape report filename`; keep unrelated changes separate.

Include reproduction steps, expected and actual behavior, environment details, and test results. Never include real confidential datasets; use synthetic examples.
