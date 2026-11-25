const pool = require('../config/db');

const crear = (nombre, correo, hash) =>
  pool.query('INSERT INTO usuarios(nombre,correo,password_hash) VALUES($1,$2,$3)', [nombre, correo, hash]);

const buscarPorCorreo = async (correo) =>
  (await pool.query('SELECT id,nombre,password_hash FROM usuarios WHERE correo=$1', [correo])).rows[0];

const idPorCorreo = async (correo) =>
  (await pool.query('SELECT id FROM usuarios WHERE correo=$1', [correo])).rows[0];

const perfil = async (id) =>
  (await pool.query('SELECT nombre,correo FROM usuarios WHERE id=$1', [id])).rows[0];

const cambiarPassword = (id, hash) =>
  pool.query('UPDATE usuarios SET password_hash=$1 WHERE id=$2', [hash, id]);

const guardarTokenRecuperacion = (usuarioId, tokenHash) =>
  pool.query(
    "INSERT INTO tokens_recuperacion(usuario_id,token_hash,expira_en) VALUES($1,$2,now()+interval '1 hour')",
    [usuarioId, tokenHash]
  );

// Al pedir un enlace nuevo, los anteriores que no se usaron dejan de servir
const invalidarTokens = (usuarioId) =>
  pool.query('UPDATE tokens_recuperacion SET usado_en=now() WHERE usuario_id=$1 AND usado_en IS NULL', [usuarioId]);

const tokenValido = async (tokenHash) =>
  (await pool.query(
    'SELECT id,usuario_id FROM tokens_recuperacion WHERE token_hash=$1 AND usado_en IS NULL AND expira_en>now()',
    [tokenHash]
  )).rows[0];

const marcarTokenUsado = (id) =>
  pool.query('UPDATE tokens_recuperacion SET usado_en=now() WHERE id=$1', [id]);

module.exports = {
  crear, buscarPorCorreo, idPorCorreo, perfil, cambiarPassword,
  guardarTokenRecuperacion, invalidarTokens, tokenValido, marcarTokenUsado,
};
