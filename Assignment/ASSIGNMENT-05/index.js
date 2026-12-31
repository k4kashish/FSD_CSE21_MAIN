const express = require('express');
const app = express();
const books = new Map();
let nextId = 1;
app.use(express.json());

function validate(req, res, next) {
  const title = req.body?.title;
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title required' });
  }
  res.locals.title = title.trim();
  next();
}

app.get('/books', (req, res) => res.json([...books.values()]));
app.post('/books', validate, (req, res) => {
  const book = { id: String(nextId++), title: res.locals.title };
  books.set(book.id, book);
  res.status(201).json(book);
});
app.param('id', (req, res, next, id) => {
  if (!books.has(id)) return res.status(404).json({ error: 'Unknown book' });
  next();
});
app.put('/books/:id', validate, (req, res) => {
  const book = books.get(req.params.id);
  book.title = res.locals.title;
  res.json(book);
});
app.delete('/books/:id', (req, res) => {
  books.delete(req.params.id);
  res.sendStatus(204);
});

if (require.main === module) app.listen(3005, '127.0.0.1');
module.exports = app;
