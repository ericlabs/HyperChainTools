const {
  recordCollection,
  addTradeNote,
  enqueueScript
} = require('../src/ledger');
const { tagEntry } = require('../src/tagging');

function seedLedger() {
  const morningCollection = recordCollection(
    'Morning Scan',
    'Aggregated RSS feeds and a few Twitter threads',
    { notes: 8 },
    ['daily']
  );

  const tradeNote = addTradeNote(
    '2022-10-29',
    'SOL',
    'Watching for a weekend grind higher after shakeout',
    'Stagger entry if volume looks supportive',
    ['weekend', 'watchlist']
  );

  const syncScript = enqueueScript(
    'export-ops',
    'cron',
    'Exports the ledger to a Markdown archive every Sunday.',
    ['ops', 'cron']
  );

  tagEntry('collection', morningCollection.id, ['review']);
  tagEntry('trade', tradeNote.id, ['review']);
  tagEntry('script', syncScript.id, ['review']);

  return { morningCollection, tradeNote, syncScript };
}

if (require.main === module) {
  const seeded = seedLedger();
  console.log('seeded entries', seeded);
}

module.exports = seedLedger;
