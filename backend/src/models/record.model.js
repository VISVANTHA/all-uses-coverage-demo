let records = [];
let nextId = 1;

function createRecord(data) {
  const record = { id: nextId, ...data };
  records.push(record);
  nextId = nextId + 1;
  return record;
}

function findRecord(id) {
  const found = records.find((r) => r.id === id);
  return found;
}

function listRecords() {
  return records;
}

module.exports = { createRecord, findRecord, listRecords };
