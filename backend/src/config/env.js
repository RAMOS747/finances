require('dotenv').config();

const produccion = process.env.NODE_ENV === 'production';

// En producción no se permite arrancar con el secreto de ejemplo: cualquiera podría falsificar sesiones.
if (produccion && !process.env.JWT_SECRET) {
  throw new Error('Falta la variable de entorno JWT_SECRET en producción');
}

// Quita espacios y la "/" final de una URL
const limpiar = (u) => u.trim().replace(/\/+$/, '');

// CORS_ORIGIN admite varias direcciones separadas por coma (ej: la de producción y la de pruebas).
const origenes = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map(limpiar).filter(Boolean);

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'cambia-este-secreto',
  corsOrigin: origenes,

  // Dirección pública del frontend: de aquí sale el enlace que va en el correo de recuperación.
  // Si no se define FRONTEND_URL se usa el primer CORS_ORIGIN (en desarrollo: http://localhost:5173).
  frontendUrl: limpiar(process.env.FRONTEND_URL || origenes[0]),

  // Envío de correo (SMTP). Si SMTP_HOST está vacío no se envía nada y el enlace se imprime en la consola.
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
  mailFrom: process.env.MAIL_FROM || process.env.SMTP_USER || 'Finances <no-responder@finances.local>',
};
