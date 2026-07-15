const express = require('express');
const usersController = require('../controllers/usersController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.use(verifyToken);

router.get('/:uid/library',  usersController.getLibrary);
router.post('/:uid/library', usersController.addBook);
router.patch('/:uid/library/:bookId/status', usersController.updateStatus);
router.delete('/:uid/library/:bookId', usersController.removeBook);

router.get('/:uid/wishlist',        usersController.getWishlist);
router.post('/:uid/wishlist',       usersController.addToWishlist);
router.delete('/:uid/wishlist/:bookId', usersController.removeFromWishlist);

module.exports = router;
