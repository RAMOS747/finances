// Envuelve un controlador async y traduce errores de PostgreSQL a respuestas JSON
module.exports = (fn) => (req, res) =>
  fn(req, res).catch((e) => {
    if (e.code === 'P0001') return res.status(400).json({ error: e.message });
    if (['23503', '22P02', '22007', '23514'].includes(e.code))
      return res.status(400).json({ error: 'Datos no válidos' });
    console.error(e);
    res.status(500).json({ error: 'Error del servidor' });
  });
