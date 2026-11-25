const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

module.exports = (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    req.uid = jwt.verify(token, jwtSecret).uid;
    next();
  } catch {
    res.status(401).json({ error: 'No autorizado' });
  }
};
