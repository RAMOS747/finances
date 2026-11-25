import { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../api/auth.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useApp } from '../context/AppContext.jsx';
import CampoPassword from '../components/CampoPassword.jsx';

export default function Login() {
  const { iniciarSesion } = useAuth();
  const { msg } = useApp();
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    datos.correo = datos.correo.trim();
    setEnviando(true);
    try {
      const r = await login(datos);
      iniciarSesion(r.token); // AuthLayout redirige a /inicio
    } catch (x) { msg(x.message, false); setEnviando(false); }
  }

  return (
    <form id="f-login" className="au-card au-card--alta" onSubmit={onSubmit}>
      <h2 className="au-tit">Bienvenido de nuevo a Finances</h2>
      <p className="au-sub">Ingresa tus datos para continuar</p>

      <div className="au-campos">
        <input className="au-input" name="correo" type="email" placeholder="Correo Electrónico" aria-label="Correo Electrónico" autoComplete="email" required />
        <div>
          <CampoPassword name="password" placeholder="Contraseña" autoComplete="current-password" />
          <Link className="au-olvido" to="/recuperar">¿Olvidaste tu contraseña?</Link>
        </div>
      </div>

      <button className="au-btn" disabled={enviando}>{enviando ? 'Ingresando…' : 'Iniciar Sesión'}</button>
      <p className="au-pie">¿No Tienes Cuenta? <Link to="/registro">Regístrate</Link></p>
    </form>
  );
}
