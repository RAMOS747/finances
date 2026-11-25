const Categoria = require('../models/categoria.model');
const { COLOR } = require('../utils/validators');
const { bad } = require('../utils/http');

exports.listar = async (req, res) => res.json(await Categoria.listar(req.uid));

exports.crear = async (req, res) => {
  const { nombre, tipo, color, icono } = req.body;
  if (!nombre?.trim() || !['gasto', 'ingreso'].includes(tipo) || !COLOR.test(color || '') || !icono?.trim())
    return bad(res, 'Debe ingresar los datos correspondientes');
  // Las predeterminadas (usuario_id NULL) son de todos: no se puede repetir nombre y tipo
  if (await Categoria.existeGlobal(nombre.trim(), tipo)) return bad(res, 'Ya existe una categoría con ese nombre', 409);
  try {
    await Categoria.crear(req.uid, { nombre: nombre.trim(), tipo, color, icono: icono.trim() });
  } catch (e) {
    if (e.code === '23505') return bad(res, 'Ya existe una categoría con ese nombre', 409);
    throw e;
  }
  res.status(201).json({ mensaje: 'Categoría guardada' });
};
