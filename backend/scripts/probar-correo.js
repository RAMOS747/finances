// Prueba el envío de correo SIN la app ni la base de datos.
// Uso (desde la carpeta backend):   npm run probar-correo -- tucorreo@gmail.com
const nodemailer = require('nodemailer');
const { smtp, mailFrom } = require('../src/config/env');

const destino = process.argv[2];
const oculto = (t) => (t ? t.slice(0, 4) + '…(' + t.length + ' caracteres)' : '(VACÍO)');

console.log('--- Lo que leyó del .env ---');
console.log('SMTP_HOST :', smtp.host || '(VACÍO)');
console.log('SMTP_PORT :', smtp.port);
console.log('SMTP_USER :', smtp.user || '(VACÍO)');
console.log('SMTP_PASS :', oculto(smtp.pass));
console.log('MAIL_FROM :', mailFrom);

if (!smtp.host) { console.error('\nSMTP_HOST está vacío: el .env no se está leyendo. Debe estar en backend/.env.'); process.exit(1); }
if (!destino) { console.error('\nFalta el correo de destino. Ejemplo: npm run probar-correo -- tucorreo@gmail.com'); process.exit(1); }
if (/^xkeysib-/.test(smtp.pass)) console.warn('\n⚠ SMTP_PASS empieza por "xkeysib-": es una API key, no una SMTP key. Genere una SMTP key en Brevo > SMTP & API > SMTP.');
if (smtp.user && !/@/.test(smtp.user)) console.warn('\n⚠ SMTP_USER no parece un correo. Debe ser el Login de Brevo (algo@smtp-brevo.com).');

const t = nodemailer.createTransport({
  host: smtp.host, port: smtp.port, secure: smtp.port === 465,
  auth: smtp.user ? { user: smtp.user, pass: smtp.pass } : undefined,
});

(async () => {
  try {
    await t.verify();
    console.log('\n✔ Conexión y credenciales correctas con', smtp.host);
  } catch (e) {
    console.error('\n✘ No se pudo conectar/autenticar:', e.message);
    console.error('  Revise SMTP_USER (Login de Brevo) y SMTP_PASS (SMTP key).');
    process.exit(1);
  }
  try {
    const info = await t.sendMail({ from: mailFrom, to: destino, subject: 'Prueba de correo - Finances', text: 'Si lee esto, el envío de correo funciona.' });
    console.log('✔ Brevo aceptó el mensaje para:', info.accepted.join(', ') || 'nadie');
    if (info.rejected.length) console.log('✘ Rechazados:', info.rejected.join(', '));
    console.log('  Respuesta:', info.response);
    console.log('\nAhora revise la bandeja de', destino, 'y la carpeta de spam. Si no llega, mire Transactional > Logs en Brevo.');
  } catch (e) {
    console.error('✘ Falló el envío:', e.message);
    console.error('  Si habla del remitente (sender), el MAIL_FROM no está validado en Brevo.');
    process.exit(1);
  }
})();
