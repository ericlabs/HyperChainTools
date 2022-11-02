const { exportAsJSON, exportAsMarkdown, exportSummary } = require('../src/exporter');

function runExport() {
  console.log('summary', exportSummary());
  console.log('markdown version below:\n', exportAsMarkdown());
  console.log('json version below:\n', exportAsJSON());
}

if (require.main === module) {
  runExport();
}

module.exports = runExport;
