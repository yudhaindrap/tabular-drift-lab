# Security

Tabular Drift Lab is client-side: CSV files are parsed and analyzed in the browser, with no application backend or upload endpoint. This does not guarantee confidentiality against the deployed host, browser extensions, or network tooling; use synthetic or approved data when testing. Exported JSON and HTML reports may contain filenames and analytical values, so users are responsible for reviewing and protecting files before sharing them.

Version `v0.1.0` runs analysis on the main browser thread and does not use a Web Worker. Very large files may affect browser responsiveness or memory.

JSON reports contain metadata, profiles, schema results, and findings. HTML reports escape dataset-controlled strings (`&`, `<`, `>`, and quotes) and do not place report data into executable JavaScript contexts. Review exported files before sharing them because filenames and analytical values may reveal sensitive information.

Do not disclose vulnerabilities in a public issue. Report them privately to the repository maintainer through the contact listed in the GitHub repository profile, including version, reproduction steps, impact, and a safe minimal example. Do not attach confidential datasets.

This static tool does not provide data storage. Unsafe HTML generation, accidental network transmission, dependency vulnerabilities, and browser issues are in scope; availability limits from intentionally huge files are known.
