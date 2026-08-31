const express = require('express');
const recordsRouter = require('./routes/records');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/records', recordsRouter);
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });
  return app;
}

module.exports = { createApp };
