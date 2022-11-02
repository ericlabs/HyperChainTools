const { ledger } = require('./ledger');

function exportAsJSON() {
  return JSON.stringify(ledger, null, 2);
}

function exportAsMarkdown() {
  const sections = [];
  sections.push('# OrbitLedger Export');
  Object.entries(ledger).forEach(([key, records]) => {
    sections.push(`## ${key}`);
    records.forEach(record => {
      sections.push(`- **${record.id}** ${record.notes || record.thesis || record.name || ''}`);
    });
  });
  return sections.join('\n');
}

function exportSummary() {
  return {
    collections: ledger.collections.length,
    trades: ledger.trades.length,
    scripts: ledger.scripts.length
  };
}

module.exports = {
  exportAsJSON,
  exportAsMarkdown,
  exportSummary
};
