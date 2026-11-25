const Presupuesto = require('../models/presupuesto.model');
const { bad } = require('../utils/http');

exports.estado = async (req, res) => {
  const mes = req.query.mes || new Date().toISOString().slice(0, 7);
  if (!/^\d{4}-\d{2}$/.test(mes)) return bad(res, 'Mes inválido');
  const r = await Presupuesto.estado(req.uid, mes);
  res.json(r ? { existe: true, ...r } : { existe: false });
};

exports.guardar = async (req, res) => {
  const { mes, valor } = req.body;
  if (!/^\d{4}-\d{2}$/.test(mes || '') || !(Number(valor) > 0))
    return bad(res, 'El presupuesto debe ser un valor numérico mayor que cero');
  await Presupuesto.guardar(req.uid, mes, valor);
  res.json({ mensaje: 'Presupuesto guardado' });
};

exports.listar = async (req, res) => res.json(await Presupuesto.listar(req.uid));

exports.notificaciones = async (req, res) => {
  await Presupuesto.generarAlerta(req.uid); // una alerta por día mientras el mes siga excedido
  res.json(await Presupuesto.notificaciones(req.uid));
};
