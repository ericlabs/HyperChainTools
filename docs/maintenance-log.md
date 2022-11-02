# Maintenance Log

1. `scripts/export-ledger.js` runs the exporter helpers to keep me honest about the current state of sessions.
2. Every few weeks I plan to run the `exportAsJSON` function and drop the output into `archive/` for manual review.
3. When commit history feels stale, the `tagEntry` helper from `src/tagging.js` helps me mark what worth re-reading without rewriting records.
