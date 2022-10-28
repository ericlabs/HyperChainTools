# Data Models

OrbitLedger tracks a mix of shaped records:

- **CollectionEntry** – keeps a name, provenance note, and optional quick stats for any curated collection.
- **TradeNote** – records the date, market, entry thesis, and outcome of a trade idea.
- **ScriptTask** – outlines scripts that feed the ledger, including purpose (sync, export, clean) and triggers.

All models stay flexible enough to hold metadata that might matter for future experiments, like linked screenshots or embed IDs.
