import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { restablecer } from '../api/auth.js';
import { useApp } from '../context/AppContext.jsx';
import CampoPassword from '../components/CampoPassword.jsx';

export default function Restablecer() {
  const { msg } = useApp();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    try {
      await restablecer({ ...Object.fromEntries(new FormData(e.target)), token: params.get('token') });
      msg('Contraseña actualizada, inicie sesión');
      navigate('/login');
    } catch (x) { msg(x.message, false); }
    finally { setEnviando(false); }
  }

  return (
    <form id="f-restablecer" className="au-card" onSubmit={onSubmit}>
      <h2 className="au-tit">Nueva Contraseña</h2>
      <p className="au-sub">Escribe tu nueva contraseña para volver a ingresar.</p>

      <div className="au-campos">
        <CampoPassword name="password" placeholder="Nueva Contraseña" autoComplete="new-password" />
      </div>

      <button className="au-btn" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar Contraseña'}</button>
    </form>
  );
}
