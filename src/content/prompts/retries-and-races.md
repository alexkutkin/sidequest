Choose a write where repeating or overlapping the operation could change the result. Trace one real request, job, command or UI action through to the effect that matters. Establish how the project distinguishes a retry from two legitimate actions with the same input.

Walk through two schedules. First let the operation succeed, lose the acknowledgement and repeat it. Then let two callers start together and interleave their reads and writes. Include a stale response if it can overwrite a newer result.

For each schedule, identify the exact point where the outcome becomes final. Check constraints, transaction boundaries, version checks and deduplication lifetimes against the actual data store or runtime. Try to disprove each failure using those guarantees.

For every remaining risk, first describe a deterministic local check. Give the starting data, where to pause each caller, the order in which to resume them and the expected and possible final values. Cite the relevant code and distinguish observed failures from predictions.

Rank by harm. Recommend the smallest safeguard at the point that controls the effect, and show how it preserves legitimate repeats. If both schedules are safe, show why. Stop before editing code or sending real requests.
