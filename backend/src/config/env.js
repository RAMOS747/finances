require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'cambia-este-secreto',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',

  // Dirección del frontend: de aquí sale el enlace que va en el correo de recuperación.
  // Si no se define FRONTEND_URL se usa CORS_ORIGIN (en desarrollo es el mismo: http://localhost:5173).
  frontendUrl: (process.env.FRONTEND_URL || process.env.CORS_ORIGIN || 'http://localhost:5173').replace(/\/$/, ''),

  // Envío de correo (SMTP). Si SMTP_HOST está vacío no se envía nada y el enlace se imprime en la consola.
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
  mailFrom: process.env.MAIL_FROM || process.env.SMTP_USER || 'Finances <no-responder@finances.local>',
};
