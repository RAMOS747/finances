const nodemailer = require('nodemailer');
const { smtp, mailFrom } = require('../config/env');

// Si no hay SMTP_HOST configurado no se envía correo: el enlace se imprime en la consola (útil en desarrollo).
const transporter = smtp.host
  ? nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465, // 465 = SSL directo; 587 = STARTTLS
      auth: smtp.user ? { user: smtp.user, pass: smtp.pass } : undefined,
      // Límites para que la función de Vercel no se quede colgada si el SMTP no responde
      connectionTimeout: 7000,
      greetingTimeout: 7000,
      socketTimeout: 8000,
    })
  : null;

async function enviarRecuperacion(correo, enlace) {
  if (!transporter) {
    console.log(`\n>>> ENLACE DE RECUPERACIÓN (SMTP sin configurar, no se envió correo): ${enlace}\n`);
    return;
  }
  const info = await transporter.sendMail({
    from: mailFrom,
    to: correo,
    subject: 'Recupera tu contraseña de Finances',
    text:
      'Recibimos una solicitud para crear una contraseña nueva en Finances.\n\n' +
      `Abre este enlace (vence en 1 hora y solo sirve una vez):\n${enlace}\n\n` +
      'Si no fuiste tú, ignora este correo: tu contraseña actual no cambia.',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:460px;margin:auto;padding:24px;color:#14161d">
        <h2 style="margin:0 0 12px">Recupera tu contraseña</h2>
        <p style="line-height:1.5">Recibimos una solicitud para crear una contraseña nueva en Finances. El enlace vence en 1 hora y solo sirve una vez.</p>
        <p style="margin:24px 0"><a href="${enlace}" style="background:#2d55ff;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:bold;display:inline-block">Crear nueva contraseña</a></p>
        <p style="font-size:13px;color:#555;line-height:1.5">Si el botón no funciona, copia este enlace en el navegador:<br><span style="word-break:break-all">${enlace}</span></p>
        <p style="font-size:13px;color:#555">Si no fuiste tú, ignora este correo: tu contraseña actual no cambia.</p>
      </div>`,
  });
  // Brevo aceptó el mensaje. Si aun así no llega, revise Transactional > Logs en el panel de Brevo y la carpeta de spam.
  console.log(`Correo de recuperación enviado a ${correo} (aceptados: ${info.accepted.join(', ') || 'ninguno'}; rechazados: ${info.rejected.join(', ') || 'ninguno'}) -> ${info.response}`);
}

module.exports = { enviarRecuperacion };
