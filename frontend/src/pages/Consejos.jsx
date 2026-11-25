import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarConsejos } from '../api/consejos.js';
import { useApp } from '../context/AppContext.jsx';

export default function Consejos() {
  const navigate = useNavigate();
  const { msg } = useApp();
  const [lista, setLista] = useState(null);

  useEffect(() => { listarConsejos().then(setLista).catch((x) => msg(x.message, false)); }, [msg]);

  return (
    <section className="view" id="v-consejos">
      <div className="titulo">
        <button className="flecha" onClick={() => navigate('/inicio')}>‹</button>
        <h2>Consejos financieros</h2>
      </div>
      <div id="lista-consejos">
        {lista && (lista.length
          ? lista.map((x) => <article key={x.titulo}><h3>{x.titulo}</h3><p>{x.explicacion}</p></article>)
          : <p>No hay consejos disponibles por el momento</p>)}
      </div>
    </section>
  );
}
