import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarMovimientos, resumen } from '../api/movimientos.js';
import { notificaciones } from '../api/presupuesto.js';
import { useApp } from '../context/AppContext.jsx';
import { money, iso, sum, tinta } from '../utils/format.js';
import { rango, mover, etiqueta } from '../utils/periodo.js';
import Icono from '../components/Icono.jsx';
import Dona from '../components/Dona.jsx';
import Barras from '../components/Barras.jsx';
import Tips from '../components/Tips.jsx';

const ORD = {
  recientes: (a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id,
  antiguos: (a, b) => a.fecha.localeCompare(b.fecha) || a.id - b.id,
  costoso: (a, b) => Number(b.valor) - Number(a.valor),
};

export default function Inicio() {
  const { cats, filtro, setFiltro, msg } = useApp();
  const navigate = useNavigate();
  const { tipo, p, ref, orden } = filtro;

  const [movs, setMovs] = useState([]);
  const [rs, setRs] = useState([]);
  const [tot, setTot] = useState([]);
  const [menu, setMenu] = useState(false);
  const [notifs, setNotifs] = useState(null); // null = oculto
  // Vista del gráfico: 'anillo' (dona por categoría) o 'barras' (gastos / ingresos / ganancia). Se recuerda entre visitas.
  const [vista, setVista] = useState(() => {
    try { return localStorage.getItem('vistaGrafico') === 'barras' ? 'barras' : 'anillo'; } catch { return 'anillo'; }
  });
  const cambiarVista = (v) => {
    setVista(v);
    try { localStorage.setItem('vistaGrafico', v); } catch { /* sin almacenamiento: no pasa nada */ }
  };

  // Carga movimientos, resumen del periodo y totales históricos (para el saldo)
  useEffect(() => {
    let vivo = true;
    const { a, b } = rango(p, ref);
    Promise.all([listarMovimientos(iso(a), iso(b)), resumen(iso(a), iso(b)), resumen()])
      .then(([m, r, t]) => { if (vivo) { setMovs(m); setRs(r); setTot(t); } })
      .catch((x) => msg(x.message, false));
    return () => { vivo = false; };
  }, [p, ref, msg]);

  // Cierra el menú de orden al tocar fuera
  useEffect(() => {
    if (!menu) return;
    const cerrar = () => setMenu(false);
    document.addEventListener('click', cerrar);
    return () => document.removeEventListener('click', cerrar);
  }, [menu]);

  const set = (cambio) => setFiltro((f) => ({ ...f, ...cambio }));
  const sigueFuturo = iso(rango(p, ref).b) > iso(new Date());
  const lista = movs.filter((m) => m.tipo === tipo).sort(ORD[orden]);

  // Saldo = ingresos − gastos (histórico). La barra verde/roja muestra la proporción entre ambos.
  const ingresos = sum(tot, 'ingreso');
  const gastos = sum(tot, 'gasto');
  const pctIngresos = ingresos + gastos > 0 ? (ingresos / (ingresos + gastos)) * 100 : 0;

  async function campana() {
    if (notifs) { setNotifs(null); return; }
    setNotifs(await notificaciones().catch(() => []));
  }

  return (
    <section className="view" id="v-inicio">
      <header className="row">
        <h1>Finances</h1>
        <button id="campana" className="circ" aria-label="Notificaciones" onClick={campana}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z" /><path d="M10 21h4" /></svg>
        </button>
      </header>

      <div id="notifs" className="panel" hidden={!notifs}>
        {notifs && (notifs.length
          ? notifs.map((x, i) => <span key={i}>🔔 {x.fecha}: {x.mensaje}<br /></span>)
          : 'No tienes notificaciones')}
      </div>

      {/* Saldo grande + barra de ingresos vs gastos */}
      <div id="saldo" className="saldo-n">{money(ingresos - gastos).replace('$', '$ ')}</div>
      <div className="barra-ig" role="img" aria-label={`Ingresos ${money(ingresos)}, gastos ${money(gastos)}`}>
        <i className="b-ing" style={{ width: pctIngresos + '%' }} />
        <i className={ingresos + gastos > 0 ? 'b-gas' : 'b-vacia'} />
      </div>
      <div className="resumen-ig">
        <span>Ingresos: <b className="v-ing">{money(ingresos)}</b></span>
        <span>Gastos: <b className="v-gas">{money(gastos)}</b></span>
      </div>

      {/* Consejos (al tocar abre la pantalla de consejos) */}
      <div id="card" className="consejo" role="button" tabIndex={0}
        onClick={() => navigate('/consejos')}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/consejos'); }}>
        <small>CONSEJOS</small>
        <Tips />
      </div>

      <div className="tipos">
        <button className={'t-gasto' + (tipo === 'gasto' ? ' on' : '')} aria-pressed={tipo === 'gasto'} onClick={() => set({ tipo: 'gasto' })}>Gasto</button>
        <button className={'t-ingreso' + (tipo === 'ingreso' ? ' on' : '')} aria-pressed={tipo === 'ingreso'} onClick={() => set({ tipo: 'ingreso' })}>Ingreso</button>
      </div>

      <div className="panel">
        <div className="periodos">
          {[['dia', 'Día'], ['semana', 'Sem'], ['mes', 'Mes'], ['anio', 'Año']].map(([k, t]) => (
            <button key={k} className={p === k ? 'on' : ''} onClick={() => set({ p: k })}>{t}</button>
          ))}
        </div>
        <div className="navfecha">
          <button id="prev" className="flecha" onClick={() => set({ ref: mover(p, ref, -1) })}>
            <svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span id="etiqueta">{etiqueta(p, ref)}</span>
          <button id="next" className="flecha" hidden={sigueFuturo} onClick={() => set({ ref: mover(p, ref, 1) })}>
            <svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        {vista === 'anillo' ? (
          <Dona filas={rs.filter((x) => x.tipo === tipo)} total={sum(rs, tipo)} tipo={tipo}>
            <button id="anadir" className="blanco" onClick={() => navigate('/movimiento')}>
              Añadir <span className="mas"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
            </button>
          </Dona>
        ) : (
          <Barras ingresos={sum(rs, 'ingreso')} gastos={sum(rs, 'gasto')}>
            <button id="anadir" className="blanco" onClick={() => navigate('/movimiento')}>
              Añadir <span className="mas"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
            </button>
          </Barras>
        )}
        {/* Botón para cambiar entre gráfico de anillo y diagrama de barras */}
        <div className="vista-fila">
          <div className="vista-sw" role="group" aria-label="Tipo de gráfico">
            <button className={vista === 'anillo' ? 'on' : ''} aria-pressed={vista === 'anillo'} aria-label="Gráfico de anillo" onClick={() => cambiarVista('anillo')}>
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.5" /></svg>
            </button>
            <button className={vista === 'barras' ? 'on' : ''} aria-pressed={vista === 'barras'} aria-label="Diagrama de barras" onClick={() => cambiarVista('barras')}>
              <svg viewBox="0 0 24 24"><path d="M6 20v-7M12 20V5M18 20v-10" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        <h3>Movimientos</h3>
        <div className="filtro">
          <button id="filtro-btn" className="circ-s" aria-label="Ordenar" onClick={(e) => { e.stopPropagation(); setMenu(!menu); }}>
            <svg viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M10 17h4" /></svg>
          </button>
          <div id="filtro-menu" className="menu" hidden={!menu}>
            {[['recientes', 'Recientes primero'], ['antiguos', 'Antiguos primero'], ['costoso', 'Costosos primero']].map(([k, t]) => (
              <button key={k} className={orden === k ? 'on' : ''} onClick={() => { set({ orden: k }); setMenu(false); }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <ul id="lista-mov" className="lista">
        {lista.length ? lista.map((m) => {
          const c = cats.find((c) => c.id == m.categoria_id) || {};
          const col = c.color || m.color;
          const icn = c.icono || m.icono;
          return (
            <li key={m.id} onClick={() => navigate('/movimiento/' + m.id, { state: { mov: m } })}>
              <span className="ic" style={col ? { background: col, color: tinta(col) } : undefined}><Icono nombre={icn} /></span>
              <div>
                <b>{m.descripcion || m.categoria}</b>
                <small>{m.fecha === iso(new Date()) ? 'Hoy' : m.fecha} · {m.categoria}</small>
              </div>
              <b className="mt">{tipo === 'gasto' ? '−' : '+'}{money(m.valor)}</b>
            </li>
          );
        }) : <li>No hay registros disponibles</li>}
      </ul>
    </section>
  );
}
