// Legacy search endpoint kept for the Day 4 code-scanning demo - intentionally vulnerable. Do NOT copy.
const express = require('express');
const { execFile } = require('child_process');

const app = express();

app.get('/tasks/search-legacy', (req, res) => {
  execFile('git', ['log', '--grep', String(req.query.q ?? '')], (err, stdout) => {
    if (err) return res.status(500).send('error');
    res.type('text/plain').send(stdout);
  });
});

module.exports = app;
