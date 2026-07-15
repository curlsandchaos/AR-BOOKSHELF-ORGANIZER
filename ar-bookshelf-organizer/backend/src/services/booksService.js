const axios = require('axios');

const OPEN_LIBRARY = 'https://openlibrary.org';

/**
 * Search Open Library by free text (title + author)
 */
exports.search = async (query) => {
  const { data } = await axios.get(`${OPEN_LIBRARY}/search.json`, {
    params: { q: query, limit: 10, fields: 'key,title,author_name,cover_i,first_publish_year,number_of_pages_median,subject' },
  });

  return (data.docs ?? []).map(mapDoc);
};

/**
 * Fetch metadata by ISBN
 */
exports.getByISBN = async (isbn) => {
  const { data } = await axios.get(`${OPEN_LIBRARY}/isbn/${isbn}.json`);
  return {
    isbn,
    title:         data.title,
    author:        (data.authors ?? []).map((a) => a.key).join(', '),
    pageCount:     data.number_of_pages ?? 0,
    publishedYear: data.publish_date ? parseInt(data.publish_date) : 0,
    coverUrl:      data.covers?.[0]
      ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg`
      : null,
  };
};

/**
 * Fetch full metadata for a known title+author (used post-OCR)
 */
exports.fetchMetadata = async (title, author) => {
  try {
    const results = await exports.search(`${title} ${author}`);
    return results[0] ?? { title, author };
  } catch {
    return { title, author };
  }
};

function mapDoc(doc) {
  return {
    id:            doc.key?.replace('/works/', '') ?? '',
    title:         doc.title ?? '',
    author:        (doc.author_name ?? []).join(', '),
    coverUrl:      doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    publishedYear: doc.first_publish_year ?? 0,
    pageCount:     doc.number_of_pages_median ?? 0,
    genre:         (doc.subject ?? []).slice(0, 2).join(' / '),
    readStatus:    'want_to_read',
  };
}
