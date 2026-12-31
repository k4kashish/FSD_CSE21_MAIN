const express = require('express');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const app = express();

for (const page of ['home', 'about', 'contact']) {
  app.get(page === 'home' ? '/' : '/' + page, async (req, res) => {
    res.type('html').send(await readFile(join(__dirname, page + '.html'), 'utf8'));
  });
}
if (require.main === module) app.listen(3006, '127.0.0.1');
module.exports = app;
