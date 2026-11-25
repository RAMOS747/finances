const { Pool } = require('pg');
require('./env');

// Si no hay DATABASE_URL, pg usa PGHOST, PGPORT, PGUSER, PGPASSWORD y PGDATABASE del .env
const pool = new Pool(process.env.DATABASE_URL ? { connectionString: process.env.DATABASE_URL } : {});

module.exports = pool;
