const pool = require('../config/db');

const listar = async () =>
  (await pool.query('SELECT titulo,explicacion,tema FROM consejos WHERE activo ORDER BY id')).rows;

module.exports = { listar };
