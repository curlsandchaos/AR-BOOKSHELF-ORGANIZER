const axios    = require('axios');
const FormData = require('form-data');
const { v4: uuidv4 } = require('uuid');
const booksService = require('../services/booksService');

const CV_SERVICE_URL = process.env.CV_SERVICE_URL || 'http://localhost:8000';

/**
 * POST /api/scan
 * Accepts a shelf image, forwards it to the Python CV service,
 * enriches detected books with full metadata, and returns results.
 */
exports.scanShelf = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided.' });

    // Forward image to Python CV microservice
    const form = new FormData();
    form.append('image', req.file.buffer, {
      filename: 'shelf.jpg',
      contentType: req.file.mimetype,
    });

    const cvResponse = await axios.post(`${CV_SERVICE_URL}/detect`, form, {
      headers: form.getHeaders(),
      timeout: 20_000,
    });

    const rawDetections = cvResponse.data.detections ?? [];

    // Enrich each detection with full book metadata
    const enriched = await Promise.all(
      rawDetections.map(async (det) => {
        const meta = await booksService.fetchMetadata(det.title, det.author);
        return { ...det, ...meta, id: uuidv4() };
      })
    );

    res.json({
      scanId:     uuidv4(),
      timestamp:  new Date().toISOString(),
      detections: enriched,
    });
  } catch (err) {
    next(err);
  }
};
