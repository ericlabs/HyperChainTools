const ledger = {
  collections: [],
  trades: [],
  scripts: []
};

class CollectionEntry {
  constructor(name, provenance, stats) {
    this.name = name;
    this.provenance = provenance;
    this.stats = stats || {};
    this.createdAt = new Date().toISOString();
  }
}

class TradeNote {
  constructor(date, market, thesis, outcome) {
    this.date = date;
    this.market = market;
    this.thesis = thesis;
    this.outcome = outcome;
    this.createdAt = new Date().toISOString();
  }
}

class ScriptTask {
  constructor(purpose, trigger, notes) {
    this.purpose = purpose;
    this.trigger = trigger;
    this.notes = notes || '';
    this.createdAt = new Date().toISOString();
  }
}

function recordCollection(name, provenance, stats) {
  const entry = new CollectionEntry(name, provenance, stats);
  ledger.collections.push(entry);
  return entry;
}

function addTradeNote(date, market, thesis, outcome) {
  const note = new TradeNote(date, market, thesis, outcome);
  ledger.trades.push(note);
  return note;
}

function enqueueScript(purpose, trigger, notes) {
  const task = new ScriptTask(purpose, trigger, notes);
  ledger.scripts.push(task);
  return task;
}

module.exports = {
  ledger,
  recordCollection,
  addTradeNote,
  enqueueScript
};
