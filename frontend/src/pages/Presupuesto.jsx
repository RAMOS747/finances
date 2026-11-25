import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { estadoPresupuesto } from '../api/presupuesto.js';
import { resumen } from '../api/movimientos.js';
import { useApp } from '../context/AppContext.jsx';
import { money, iso, MESES, cap, tinta } from '../utils/format.js';
import Icono from '../components/Icono.jsx';

const NARANJA = '#ff8a1f';
const Barra = ({ f, color }) => (
  <div className="barra">
    <i style={{ width: Math.min(f * 100, 100) + '%', background: color || (f >= 0.9 ? '#d32f2f' : f >= 0.6 ? '#c0570b' : '#2f5bff') }} />
  </div>
);

export default function Presupuesto() {
  const { cats, msg } = useApp();
  const navigate = useNavigate();
  const [datos, setDatos] = useState(null); // { p, rs }
  const n = new Date();

  useEffect(() => {
    const a = new Date(n.getFullYear(), n.getMonth(), 1), b = new Date(n.getFullYear(), n.getMonth() + 1, 1);
    Promise.all([estadoPresupuesto(iso(n).slice(0, 7)), resumen(iso(a), iso(b))])
      .then(([p, rs]) => setDatos({ p, rs }))
      .catch((x) => msg(x.message, false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mes = cap(MESES[n.getMonth()]);
  let card = null, porCat = null;
  if (datos) {
    const { p, rs } = datos;
    if (!p.existe) {
      card = <><b>{mes}</b><p>Todavía no se ha establecido un presupuesto para este mes</p></>;
    } else {
      const pres = Number(p.presupuesto), g = Number(p.gastado);
      const dias = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() - n.getDate();
      card = (
        <>
          <div className="row"><b>{mes}</b><b>{Math.round((g / pres) * 100)}%</b></div>
          <h2>{money(g)} de {money(pres)}</h2>
          <Barra f={g / pres} color={NARANJA} />
          <p>{p.excedido ? '⚠ Se ha excedido el límite' : `Te quedan ${money(p.disponible)} para ${dias} días`}</p>
        </>
      );
      const gastos = rs.filter((x) => x.tipo === 'gasto');
      porCat = gastos.length ? gastos.map((x) => (
        <div className="pc" key={x.categoria}>
          <span className="ic" style={{ background: x.color, color: tinta(x.color) }}>
            <Icono nombre={x.icono || cats.find((c) => c.nombre === x.categoria)?.icono || '•'} />
          </span>
          <div>
            <div className="row"><b>{x.categoria}</b><small>{money(x.total)} de {money(pres)}</small></div>
            <Barra f={x.total / pres} />
          </div>
        </div>
      )) : <p>No hay gastos este mes</p>;
    }
  }

  return (
    <section className="view" id="v-presupuesto">
      <h2>Presupuesto</h2>
      <div id="pres-card" className="hero">{card}</div>
      <h3>Por categoría</h3>
      <div id="pres-cats" className="hero morado">{porCat}</div>
      <button id="ajustar" className="btn azul" onClick={() => navigate('/presupuesto/editar')}>Ajustar el presupuesto</button>
    </section>
  );
}
