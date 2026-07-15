const admin = require('../config/firebase');

exports.verifyToken = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header.' });
  }
  try {
    const token       = header.split(' ')[1];
    req.decodedToken  = await admin.auth().verifyIdToken(token);
    next();
  } catch {
    res.status(403).json({ error: 'Unauthorized.' });
  }
};
