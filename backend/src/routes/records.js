const express = require('express');
const { createRecord, findRecord, listRecords } = require('../models/record.model');

const router = express.Router();

router.get('/', (req, res) => {
  const all = listRecords();
  res.json(all);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const record = findRecord(id);
  if (record) {
    res.json(record);
  } else {
    res.status(404).json({ error: 'not found' });
  }
});

router.post('/', (req, res) => {
  const body = req.body;
  if (!body || !body.name) {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  const created = createRecord(body);
  res.status(201).json(created);
});

module.exports = router;
