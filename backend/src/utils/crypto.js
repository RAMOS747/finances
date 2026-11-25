const crypto = require('crypto');

const sha = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');
const tokenAleatorio = () => crypto.randomBytes(24).toString('hex');

module.exports = { sha, tokenAleatorio };
