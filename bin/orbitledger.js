#!/usr/bin/env node
const seedLedger = require('../scripts/seed-ledger');
const runSampleJournal = require('../scripts/sample-journal');

const [, , command] = process.argv;

switch (command) {
  case 'seed':
    seedLedger();
    break;
  case 'journal':
    runSampleJournal();
    break;
  default:
    console.log('Usage: orbitledger <command>\nCommands:\n  seed    populate the ledger with a collection, trade, and scripts\n  journal add a quick nightly journal entry');
}
