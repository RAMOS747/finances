const pool = require('../config/db');

const listar = async (uid, desde, hasta) =>
  (await pool.query(
    `SELECT m.id,m.tipo,m.valor,to_char(m.fecha,'YYYY-MM-DD') AS fecha,m.descripcion,m.categoria_id,
            c.nombre AS categoria,c.color,c.icono
     FROM movimientos m JOIN categorias c ON c.id=m.categoria_id
     WHERE m.usuario_id=$1 AND m.eliminado_en IS NULL
       AND ($2::date IS NULL OR m.fecha>=$2) AND ($3::date IS NULL OR m.fecha<$3)
     ORDER BY m.fecha DESC, m.id DESC`,
    [uid, desde || null, hasta || null]
  )).rows;

const crear = (uid, b) =>
  pool.query(
    'INSERT INTO movimientos(usuario_id,categoria_id,tipo,valor,fecha,descripcion) VALUES($1,$2,$3,$4,$5,$6)',
    [uid, b.categoria_id, b.tipo, b.valor, b.fecha, b.descripcion?.trim() || null]
  );

const actualizar = (uid, id, b) =>
  pool.query(
    `UPDATE movimientos SET categoria_id=$1,tipo=$2,valor=$3,fecha=$4,descripcion=$5
     WHERE id=$6 AND usuario_id=$7 AND eliminado_en IS NULL`,
    [b.categoria_id, b.tipo, b.valor, b.fecha, b.descripcion?.trim() || null, id, uid]
  );

const eliminar = (uid, id) =>
  pool.query(
    'UPDATE movimientos SET eliminado_en=now() WHERE id=$1 AND usuario_id=$2 AND eliminado_en IS NULL',
    [id, uid]
  );

const resumen = async (uid, desde, hasta) =>
  (await pool.query(
    `SELECT m.tipo,c.nombre AS categoria,c.color,c.icono,SUM(m.valor) AS total
     FROM movimientos m JOIN categorias c ON c.id=m.categoria_id
     WHERE m.usuario_id=$1 AND m.eliminado_en IS NULL
       AND ($2::date IS NULL OR m.fecha>=$2) AND ($3::date IS NULL OR m.fecha<$3)
     GROUP BY 1,2,3,4 ORDER BY total DESC`,
    [uid, desde || null, hasta || null]
  )).rows;

module.exports = { listar, crear, actualizar, eliminar, resumen };
