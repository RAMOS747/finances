const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { jwtSecret, frontendUrl } = require('../config/env');
const Usuario = require('../models/usuario.model');
const { PASS, MAIL } = require('../utils/validators');
const { sha, tokenAleatorio } = require('../utils/crypto');
const { bad } = require('../utils/http');
const { enviarRecuperacion } = require('../utils/mailer');

// HU-01 Registro
exports.registro = async (req, res) => {
  const { nombre, correo, password } = req.body;
  if (!nombre?.trim() || !MAIL.test(correo || '') || !PASS.test(password || ''))
    return bad(res, 'Datos inválidos: revise nombre, correo y contraseña (mínimo 8 caracteres, una mayúscula y un número). Intente con datos diferentes.');
  try {
    await Usuario.crear(nombre.trim(), correo, await bcrypt.hash(password, 10));
  } catch (e) {
    if (e.code === '23505') return bad(res, 'Este correo ya está en uso, use uno diferente', 409);
    throw e;
  }
  res.status(201).json({ mensaje: 'Registro con éxito' });
};

// HU-02 Login
exports.login = async (req, res) => {
  const { correo, password } = req.body;
  const u = await Usuario.buscarPorCorreo(correo || '');
  if (!u || !(await bcrypt.compare(password || '', u.password_hash)))
    return bad(res, 'Credenciales no válidas', 401);
  res.json({ token: jwt.sign({ uid: u.id }, jwtSecret, { expiresIn: '8h' }), nombre: u.nombre });
};

// HU-03 Recuperación: genera un token, guarda solo su hash y envía el enlace al correo.
exports.recuperar = async (req, res) => {
  const correo = String(req.body.correo || '').trim();
  const u = await Usuario.idPorCorreo(correo);
  if (u) {
    const t = tokenAleatorio();
    await Usuario.invalidarTokens(u.id);
    await Usuario.guardarTokenRecuperacion(u.id, sha(t));
    const enlace = `${frontendUrl}/restablecer?token=${t}`;
    // Se espera (await) a que el correo salga: en Vercel la función se congela al responder
    // y un envío "en segundo plano" nunca llegaría a completarse.
    try {
      await enviarRecuperacion(correo, enlace);
    } catch (e) {
      console.error('No se pudo enviar el correo de recuperación:', e.message);
    }
  } else if (process.env.NODE_ENV !== 'production') {
    // Solo en la consola del servidor (el usuario recibe siempre la misma respuesta).
    console.log(`Recuperación: no existe ninguna cuenta con el correo "${correo}". No se envía nada.`);
  }
  res.json({ mensaje: 'Si la cuenta existe, recibirá las instrucciones de recuperación' });
};

exports.restablecer = async (req, res) => {
  const { token, password } = req.body;
  if (!PASS.test(password || '')) return bad(res, 'La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número');
  const t = await Usuario.tokenValido(sha(token || ''));
  if (!t) return bad(res, 'Enlace inválido o vencido');
  await Usuario.cambiarPassword(t.usuario_id, await bcrypt.hash(password, 10));
  await Usuario.marcarTokenUsado(t.id);
  res.json({ mensaje: 'Contraseña actualizada' });
};

exports.perfil = async (req, res) => res.json(await Usuario.perfil(req.uid));
