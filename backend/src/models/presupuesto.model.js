const pool = require('../config/db');

const estado = async (uid, mes) =>
  (await pool.query(
    'SELECT presupuesto,gastado,disponible,excedido FROM v_estado_presupuesto WHERE usuario_id=$1 AND mes=$2',
    [uid, mes + '-01']
  )).rows[0];

const guardar = (uid, mes, valor) =>
  pool.query(
    `INSERT INTO presupuestos(usuario_id,mes,valor) VALUES($1,$2,$3)
     ON CONFLICT (usuario_id,mes) DO UPDATE SET valor=EXCLUDED.valor`,
    [uid, mes + '-01', valor]
  );

const listar = async (uid) =>
  (await pool.query(
    "SELECT to_char(mes,'YYYY-MM') AS mes,valor FROM presupuestos WHERE usuario_id=$1 ORDER BY mes DESC",
    [uid]
  )).rows;

const generarAlerta = (uid) =>
  pool.query(
    `INSERT INTO notificaciones(usuario_id,tipo,mensaje)
     SELECT usuario_id,'presupuesto_excedido','Ha excedido su presupuesto mensual' FROM v_estado_presupuesto
     WHERE usuario_id=$1 AND mes=date_trunc('month',current_date)::date AND excedido ON CONFLICT DO NOTHING`,
    [uid]
  );

const notificaciones = async (uid) =>
  (await pool.query(
    "SELECT mensaje,to_char(fecha,'YYYY-MM-DD') AS fecha FROM notificaciones WHERE usuario_id=$1 ORDER BY fecha DESC LIMIT 5",
    [uid]
  )).rows;

module.exports = { estado, guardar, listar, generarAlerta, notificaciones };
