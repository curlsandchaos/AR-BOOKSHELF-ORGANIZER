const express = require('express');
const multer  = require('multer');
const scanController = require('../controllers/scanController');

const router  = express.Router();
const upload  = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// POST /api/scan  — multipart image upload → book detections
router.post('/', upload.single('image'), scanController.scanShelf);

module.exports = router;
