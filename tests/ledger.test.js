const { recordCollection, ledger } = require('../src/ledger');

function ledgerSmoke() {
  ledger.collections.length = 0;
  const entry = recordCollection('Test Collection', 'fixture run', { items: 1 });
  return ledger.collections.includes(entry);
}

if (require.main === module) {
  console.log('ledger smoke test', ledgerSmoke());
}

module.exports = ledgerSmoke;
