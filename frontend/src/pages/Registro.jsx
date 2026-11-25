import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registro } from '../api/auth.js';
import { useApp } from '../context/AppContext.jsx';
import CampoPassword from '../components/CampoPassword.jsx';

// Reglas de la contraseña (las mismas que pide el backend: 8+, mayúscula y número)
const REGLAS = [
  ['8+ caracteres', (p) => p.length >= 8],
  ['1 mayúscula', (p) => /[A-Z]/.test(p)],
  ['1 número', (p) => /\d/.test(p)],
];

export default function Registro() {
  const { msg } = useApp();
  const navigate = useNavigate();
  const [pass, setPass] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    datos.nombre = datos.nombre.trim();
    datos.correo = datos.correo.trim();
    if (!REGLAS.every(([, cumple]) => cumple(datos.password)))
      return msg('La contraseña debe tener 8 o más caracteres, una mayúscula y un número', false);
    setEnviando(true);
    try {
      msg((await registro(datos)).mensaje);
      navigate('/login');
    } catch (x) { msg(x.message, false); }
    finally { setEnviando(false); }
  }

  return (
    <form id="f-registro" className="au-card au-card--alta" onSubmit={onSubmit}>
      <h2 className="au-tit">Crea tu Cuenta</h2>
      <p className="au-sub">Controla tus Finanzas</p>

      <div className="au-campos">
        <input className="au-input" name="correo" type="email" placeholder="Correo Electrónico" aria-label="Correo Electrónico" autoComplete="email" required />
        <input className="au-input" name="nombre" placeholder="Nombre de Usuario" aria-label="Nombre de Usuario" autoComplete="username" required />
        <div>
          <CampoPassword name="password" placeholder="Contraseña" autoComplete="new-password" value={pass} onChange={(e) => setPass(e.target.value)} />
          {pass && (
            <ul className="au-reglas" aria-live="polite">
              {REGLAS.map(([txt, cumple]) => <li key={txt} className={cumple(pass) ? 'cumple' : ''}>{txt}</li>)}
            </ul>
          )}
        </div>
      </div>

      <button className="au-btn" disabled={enviando}>{enviando ? 'Creando…' : 'Crear Cuenta'}</button>
      <p className="au-pie">¿Ya Tienes Cuenta? <Link to="/login">Inicia Sesión</Link></p>
    </form>
  );
}
