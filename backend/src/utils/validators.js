const PASS = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const COLOR = /^#[0-9A-Fa-f]{6}$/;

const validarMovimiento = (b) => {
  if (!['gasto', 'ingreso'].includes(b.tipo)) return 'tipo';
  if (!(Number(b.valor) > 0)) return 'valor (debe ser mayor que cero)';
  if (!b.categoria_id) return 'categoría';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.fecha || '')) return 'fecha';
  return null;
};

module.exports = { PASS, MAIL, COLOR, validarMovimiento };
