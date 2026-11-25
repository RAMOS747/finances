import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recuperar } from '../api/auth.js';
import { useApp } from '../context/AppContext.jsx';

// El backend envía el enlace al correo (si no tiene SMTP configurado, lo imprime en su terminal).
// Esta pantalla no cambia según el proveedor de correo: todo eso vive en el backend.
export default function Recuperar() {
  const { msg } = useApp();
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    datos.correo = datos.correo.trim();
    setEnviando(true);
    try { msg((await recuperar(datos)).mensaje); }
    catch (x) { msg(x.message, false); }
    finally { setEnviando(false); }
  }

  return (
    <form id="f-recuperar" className="au-card" onSubmit={onSubmit}>
      <h2 className="au-tit">Recuperar Contraseña</h2>
      <p className="au-sub">Ingresa el correo previamente registrado y te enviaremos un enlace de recuperación.</p>

      <div className="au-campos">
        <input className="au-input" name="correo" type="email" placeholder="Correo Electrónico" aria-label="Correo Electrónico" autoComplete="email" required />
      </div>

      <button className="au-btn" disabled={enviando}>{enviando ? 'Enviando…' : 'Enviar Enlace'}</button>
      <p className="au-pie"><Link to="/login">Volver a Iniciar Sesión</Link></p>
    </form>
  );
}
