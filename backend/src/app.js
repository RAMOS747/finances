const express = require('express');
const cors = require('cors');
const { corsOrigin } = require('./config/env');
const routes = require('./routes');

const app = express();
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, servicio: 'API Finances' }));
app.get('/api/salud', (req, res) => res.json({ ok: true }));
app.use('/api', routes);

// Errores no controlados: respuesta JSON en vez de colgar la petición
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
