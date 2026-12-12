# Algorithms

## Type inference

Each column ignores blank values, normalizes boolean candidates, then checks supported numeric and ISO date formats. If no stricter type matches, the column is a string; an entirely empty column is unknown.

## Profile metrics

Missing values are blank or whitespace-only strings. Duplicate rows are counted as excess occurrences after the first identical row, using all columns; duplicate rate is excess rows divided by total rows. Categorical distributions exclude missing values and report count and percentage.

Numeric columns retain finite values sorted ascending. The engine reports minimum, maximum, mean, median, population standard deviation, Q1, Q3, and IQR (`Q3 - Q1`) using interpolated quantiles. IQR-based outlier candidates are derived from the usual fences `Q1 - 1.5 * IQR` and `Q3 + 1.5 * IQR` where applicable.

## Schema comparison

Baseline and current columns are compared for added, removed, type-changed, and reordered columns. Types are inferred independently for each dataset before comparison.

## Quality regression

Missing-rate and duplicate-rate increases are compared against configurable warning and critical thresholds. Schema changes use configured severities: added columns are informational by default, removed and type-changed columns are warnings, and reorder changes are informational. Findings include a title, description, severity, and evidence.

## Distribution comparison and drift

The Drift view compares descriptive profiles such as numeric summaries and categorical frequencies and presents indicators for review. These are descriptive comparison signals, not formal statistical drift tests. Version `v0.1.0` does not claim statistical significance, p-values, confidence intervals, or a formal hypothesis test such as KS or chi-square. Treat the indicators as investigation prompts and apply a domain-appropriate statistical method separately when required.
