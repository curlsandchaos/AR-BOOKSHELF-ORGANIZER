const admin = require('../config/firebase');
const db    = admin.firestore();

const libraryCol  = (uid) => db.collection('users').doc(uid).collection('library');
const wishlistCol = (uid) => db.collection('users').doc(uid).collection('wishlist');

exports.getLibrary = async (req, res, next) => {
  try {
    const snap = await libraryCol(req.params.uid).orderBy('addedAt', 'desc').get();
    res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  } catch (err) { next(err); }
};

exports.addBook = async (req, res, next) => {
  try {
    const { uid }  = req.params;
    const book     = { ...req.body, addedAt: new Date().toISOString(), readStatus: 'want_to_read' };
    const ref      = await libraryCol(uid).add(book);
    res.status(201).json({ id: ref.id, ...book });
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { uid, bookId } = req.params;
    const { readStatus }  = req.body;
    await libraryCol(uid).doc(bookId).update({ readStatus });
    res.json({ success: true });
  } catch (err) { next(err); }
};

exports.removeBook = async (req, res, next) => {
  try {
    await libraryCol(req.params.uid).doc(req.params.bookId).delete();
    res.json({ success: true });
  } catch (err) { next(err); }
};

exports.getWishlist = async (req, res, next) => {
  try {
    const snap = await wishlistCol(req.params.uid).orderBy('addedAt', 'desc').get();
    res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  } catch (err) { next(err); }
};

exports.addToWishlist = async (req, res, next) => {
  try {
    const book = { ...req.body, addedAt: new Date().toISOString() };
    const ref  = await wishlistCol(req.params.uid).add(book);
    res.status(201).json({ id: ref.id, ...book });
  } catch (err) { next(err); }
};

exports.removeFromWishlist = async (req, res, next) => {
  try {
    await wishlistCol(req.params.uid).doc(req.params.bookId).delete();
    res.json({ success: true });
  } catch (err) { next(err); }
};
