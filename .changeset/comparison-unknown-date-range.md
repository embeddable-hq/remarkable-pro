---
'@embeddable.com/remarkable-pro': patch
---

Fix comparison components crashing when the primary date range uses a relative preset not in `dateRangesOptions` (e.g. "Last 90 days"): the comparison period getter now receives the provided date range instead of `undefined`, so no comparison is shown when that range has no dates.
