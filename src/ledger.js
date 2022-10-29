const ledger = {
  collections: [],
  trades: [],
  scripts: []
};

function makeId(prefix) {
  return `${prefix}-${Math.random().toString(36).substr(2, 6)}`;
}

class CollectionEntry {
  constructor(name, provenance, stats, tags) {
    this.id = makeId('collection');
    this.name = name;
    this.provenance = provenance;
    this.stats = stats || {};
    this.tags = Array.isArray(tags) ? tags.slice() : [];
    this.createdAt = new Date().toISOString();
  }
}

class TradeNote {
  constructor(date, market, thesis, outcome, tags) {
    this.id = makeId('trade');
    this.date = date;
    this.market = market;
    this.thesis = thesis;
    this.outcome = outcome;
    this.tags = Array.isArray(tags) ? tags.slice() : [];
    this.createdAt = new Date().toISOString();
  }
}

class ScriptTask {
  constructor(purpose, trigger, notes, tags) {
    this.id = makeId('script');
    this.purpose = purpose;
    this.trigger = trigger;
    this.notes = notes || '';
    this.tags = Array.isArray(tags) ? tags.slice() : [];
    this.createdAt = new Date().toISOString();
  }
}

function recordCollection(name, provenance, stats, tags) {
  const entry = new CollectionEntry(name, provenance, stats, tags);
  ledger.collections.push(entry);
  return entry;
}

function addTradeNote(date, market, thesis, outcome, tags) {
  const note = new TradeNote(date, market, thesis, outcome, tags);
  ledger.trades.push(note);
  return note;
}

function enqueueScript(purpose, trigger, notes, tags) {
  const task = new ScriptTask(purpose, trigger, notes, tags);
  ledger.scripts.push(task);
  return task;
}

function applyTags(entry, tags) {
  const safeTags = Array.isArray(tags) ? tags : [tags];
  safeTags.forEach(tag => {
    if (!entry.tags.includes(tag)) {
      entry.tags.push(tag);
    }
  });
  return entry;
}

module.exports = {
  ledger,
  recordCollection,
  addTradeNote,
  enqueueScript,
  applyTags
};
