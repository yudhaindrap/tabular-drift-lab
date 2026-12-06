# Architecture

Client-side flow: Upload → CSV parser → profiler → comparators/detectors → findings → dashboard/report.

Future analysis must keep data in memory, include evidence with findings, use configurable thresholds, and escape all dataset-controlled strings in HTML reports.
