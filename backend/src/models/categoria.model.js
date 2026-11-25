const pool = require('../config/db');

const listar = async (uid) =>
  (await pool.query(
    `SELECT id,nombre,tipo,color,icono,usuario_id IS NULL AS predeterminada
     FROM categorias WHERE usuario_id IS NULL OR usuario_id=$1 ORDER BY tipo,nombre`,
    [uid]
  )).rows;

const existeGlobal = async (nombre, tipo) =>
  (await pool.query(
    'SELECT 1 FROM categorias WHERE usuario_id IS NULL AND lower(nombre)=lower($1) AND tipo=$2',
    [nombre, tipo]
  )).rowCount > 0;

const crear = (uid, { nombre, tipo, color, icono }) =>
  pool.query('INSERT INTO categorias(usuario_id,nombre,tipo,color,icono) VALUES($1,$2,$3,$4,$5)', [
    uid, nombre, tipo, color, icono,
  ]);

module.exports = { listar, existeGlobal, crear };
