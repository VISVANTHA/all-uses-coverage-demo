const fs = require('fs');
const path = require('path');

function listCoveredMetrics() {
  const dir = __dirname;
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

module.exports = { listCoveredMetrics };
