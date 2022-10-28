const { recordCollection, addTradeNote, enqueueScript } = require('../src/ledger');

function runSampleJournal() {
  recordCollection('Nightly Research', 'Scraped community threads for signal', { items: 12 });
  addTradeNote('2022-10-28', 'ETH', 'Thesis: sideways breakout fuel', 'Placed small test position.');
  enqueueScript('sync-ledger', 'manual', 'Running this before an evening write-up to keep the journal current.');
}

if (require.main === module) {
  runSampleJournal();
  console.log('OrbitLedger sample entries created.');
}

module.exports = runSampleJournal;
