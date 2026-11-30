---
'@embeddable.com/remarkable-pro': patch
---

Fix comparison components crashing when the primary date range uses a relative preset not in `dateRangesOptions` (e.g. "Last 3 months"): the comparison range now falls back to the provided date range.
