const Movimiento = require('../models/movimiento.model');
const { validarMovimiento } = require('../utils/validators');
const { bad } = require('../utils/http');

exports.listar = async (req, res) =>
  res.json(await Movimiento.listar(req.uid, req.query.desde, req.query.hasta));

exports.crear = async (req, res) => {
  const e = validarMovimiento(req.body);
  if (e) return bad(res, 'Campo inválido o vacío: ' + e);
  await Movimiento.crear(req.uid, req.body);
  res.status(201).json({ mensaje: 'Movimiento guardado con éxito' });
};

exports.actualizar = async (req, res) => {
  const e = validarMovimiento(req.body);
  if (e) return bad(res, 'Campo inválido o vacío: ' + e);
  const r = await Movimiento.actualizar(req.uid, req.params.id, req.body);
  if (!r.rowCount) return bad(res, 'Movimiento no encontrado', 404);
  res.json({ mensaje: 'Actualización con éxito' });
};

exports.eliminar = async (req, res) => {
  const r = await Movimiento.eliminar(req.uid, req.params.id);
  if (!r.rowCount) return bad(res, 'Movimiento no encontrado', 404);
  res.json({ mensaje: 'Movimiento eliminado' });
};

exports.resumen = async (req, res) =>
  res.json(await Movimiento.resumen(req.uid, req.query.desde, req.query.hasta));
