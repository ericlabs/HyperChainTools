# CLI & Automation

OrbitLedger exposes a tiny command palette for nightly automation.

## Commands
- `orbitledger seed` populates the ledger with demo entries (collections, trades, scripts) and demonstrates how the tagging helpers work.
- `orbitledger journal` runs the simple journaling helper that was described in `scripts/sample-journal.js`.

## Automation ideas
1. Hook the `seed` command to a Sunday cron job for building weekly reports.
2. Run `journal` manually at the end of each hacking session to capture the state of quick trades and notes.
3. Surface the `bin/orbitledger.js` commands through a personal `npm link` so the commands feel native in the shell.
