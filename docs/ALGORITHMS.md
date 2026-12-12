# Algorithms

## Type inference

Each column ignores blank values, normalizes boolean candidates, then checks supported numeric and ISO date formats. If no stricter type matches, the column is a string; an entirely empty column is unknown. Numeric-looking identifiers with leading zeroes, such as `00123`, remain strings so identifier formatting is not lost. Ambiguous date formats are not coerced; only supported ISO date formats are inferred as dates.

## Profile metrics

Missing values are blank or whitespace-only strings. Missing rate is calculated per column as `missing values / total rows * 100`. The Overview quality summary reports the arithmetic mean of the per-column missing rates; the current implementation does not expose a separate all-cells dataset missing rate.

Duplicate rows are counted as excess occurrences after the first identical row, using the raw string values across all columns. Values such as `001` and `1` are different when their raw CSV values differ. Duplicate rate is excess rows divided by total rows. Categorical distributions exclude missing values and report count and percentage.

Numeric columns retain finite values sorted ascending. The engine reports minimum, maximum, mean, median, population standard deviation, Q1, Q3, and IQR (`Q3 - Q1`) using interpolated quantiles. The current version calculates IQR but does not extract, count, or display outlier candidates from IQR fences.

## Schema comparison

Baseline and current columns are matched by exact, case-sensitive column name and compared for added, removed, type-changed, and reordered columns. A rename is represented as one removed column and one added column. Reorder comparison uses only columns present in both datasets, so inserting a new column does not by itself create an order change. Types are inferred independently for each dataset before comparison.

## Quality regression

Missing-rate and duplicate-rate increases are compared using percentage-point thresholds. Defaults are warning `5` and critical `20` percentage points for both metrics. Only increases create regression findings; decreases do not. Custom thresholds can be passed to the analysis engine, although the current UI does not expose threshold controls. Schema changes use configured severities: added columns are informational by default, removed and type-changed columns are warnings, and reorder changes are informational. Findings include a title, description, severity, and evidence. The Overview currently labels its five-item severity-sorted list “Recent Findings”; this is a priority list, not a time-ordered activity feed.

## Distribution comparison and drift

The Drift view compares descriptive profiles such as numeric summaries and categorical frequencies and presents indicators for review. These are descriptive comparison signals, not formal statistical drift tests. Version `v0.1.0` does not claim statistical significance, p-values, confidence intervals, or a formal hypothesis test such as KS or chi-square. Treat the indicators as investigation prompts and apply a domain-appropriate statistical method separately when required.
