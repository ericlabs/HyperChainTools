# OrbitLedger

OrbitLedger is a solo experiment that blends Web2-and-Web3 tooling into a personal operations dashboard. It tracks humble experiments, utility scripts, collections, and trade ideas while giving me a playground for trying out new automation patterns.

## Goals
- Keep the system lightweight and chronological, like a dev journal.
- Capture both data models (collections, trades) and the scripts that update them.
- Maintain clear documentation so the solo workflow is repeatable and readable.

## Structure
- `docs/` contains running notes, decision logs, and playlists for future features.
- `src/` will house helpers, data builders, and CLI helpers.
- `scripts/` (future) will store small automation scripts that seed or sync data.

This repo is intentionally personal and iterative: each nibble of work leads to a commit, slowly building something believable from scratch.

## Usage

- `npm run start` loads the core ledger helpers (`src/ledger.js`) in case I want to tinker with the objects directly.
- `orbitledger seed` and `orbitledger journal` (see `bin/orbitledger.js`) are the current CLI shortcuts I run after hours.
- Scripts in `scripts/` are loose helpers that mirror journal entries and export flows; they stay lightweight so I can update them without worrying about heavy setup.

## Future work

- Build a small web visualizer for the ledger so I can browse trades and collections before pushing commits.
- Add a scheduler that wires `scripts/export-ledger.js` into a weekend cron job with automated uploads to a personal archive.
- Introduce a `docs/changelog.md` to record how each exported snapshot evolved, keeping the history human and handwritten.
