const booksService = require('../services/booksService');

exports.searchBooks = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Query param `q` required.' });
    const results = await booksService.search(q);
    res.json({ results });
  } catch (err) { next(err); }
};

exports.getByISBN = async (req, res, next) => {
  try {
    const book = await booksService.getByISBN(req.params.isbn);
    if (!book) return res.status(404).json({ error: 'Book not found.' });
    res.json(book);
  } catch (err) { next(err); }
};
