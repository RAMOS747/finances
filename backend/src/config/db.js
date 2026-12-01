const { Pool } = require('pg');
require('./env');

// En producción (Vercel + Neon) se usa DATABASE_URL, que Neon exige con SSL.
// En local, si no hay DATABASE_URL, pg usa PGHOST, PGPORT, PGUSER, PGPASSWORD y PGDATABASE del .env
const url = process.env.DATABASE_URL;
const esLocal = !url || /@(localhost|127\.0\.0\.1)/.test(url);

const pool = new Pool(
  url
    ? {
        connectionString: url,
        ssl: esLocal ? false : { rejectUnauthorized: false },
        // En serverless cada instancia abre sus propias conexiones: pocas y de vida corta.
        max: 5,
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 8000,
      }
    : {}
);

module.exports = pool;
