import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { perfil } from '../api/auth.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useApp } from '../context/AppContext.jsx';
import { inicial } from '../utils/format.js';

export default function Perfil() {
  const { cerrarSesion } = useAuth();
  const { msg } = useApp();
  const navigate = useNavigate();
  const [p, setP] = useState({ nombre: '', correo: '' });

  useEffect(() => { perfil().then(setP).catch((x) => msg(x.message, false)); }, [msg]);

  return (
    <section className="view" id="v-usuario">
      <h2 className="pu-tit">Perfil</h2>
      <div className="avatar" id="p-avatar" aria-hidden="true">{inicial(p.nombre)}</div>
      <div className="pu-datos">
        <small>Nombre</small><p id="p-nombre" className="dato">{p.nombre}</p>
        <small>Correo</small><p id="p-correo" className="dato">{p.correo}</p>
      </div>
      <button id="salir" className="btn gris" onClick={() => { cerrarSesion(); navigate('/'); }}>Cerrar Sesión</button>
    </section>
  );
}
