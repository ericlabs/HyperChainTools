const { ledger, applyTags } = require('./ledger');

const typeMap = {
  collection: 'collections',
  trade: 'trades',
  script: 'scripts'
};

function _resolveCollection(type) {
  return ledger[typeMap[type]] || [];
}

function tagEntry(type, id, tags) {
  const pool = _resolveCollection(type);
  const entry = pool.find(item => item.id === id);
  if (!entry) {
    throw new Error(`Entry ${id} not found in ${type}`);
  }
  return applyTags(entry, tags);
}

function listTagged(type, tag) {
  const pool = _resolveCollection(type);
  return pool.filter(entry => entry.tags.includes(tag));
}

module.exports = {
  tagEntry,
  listTagged
};
