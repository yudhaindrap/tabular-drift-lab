# Roadmap

## Completed for v0.1.0

- Milestones 1–4: foundation, analysis engine, intelligence, and reporting.
- 5.1 Performance optimization: lazy loading and code splitting reduced the initial JavaScript bundle to approximately 258.79 KB.
- 5.2 Web Worker evaluation: evaluated and deferred; the release remains main-thread based.
- 5.3 Application testing: regression suite, lint, production build, browser workflow checks, and engine benchmarks completed.
- 5.4 Documentation finalization: repository documentation and security/privacy guidance.

## Release preparation

- 5.5 Public deployment: deploy the production build to a static host and verify upload, analysis, exports, print/PDF, responsive layouts, and lazy-loaded pages.
- 5.6 GitHub release: tag and publish `v0.1.0` with release notes, screenshots, demo link, and installation instructions.

## Future

- Re-evaluate a Web Worker if larger real-world datasets cause unacceptable main-thread blocking.
- Consider formal statistical drift tests only with explicit method selection, assumptions, and interpretation guidance.
- Continue performance and accessibility improvements based on production feedback.
