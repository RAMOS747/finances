import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { guardarPresupuesto, listarPresupuestos } from '../api/presupuesto.js';
import { useApp } from '../context/AppContext.jsx';
import { money, MESES, cap } from '../utils/format.js';

export default function PresupuestoForm() {
  const { msg } = useApp();
  const navigate = useNavigate();
  const mesRef = useRef();
  const [lista, setLista] = useState([]);
  const [f, setF] = useState({ mes: '', valor: '' });

  const cargar = useCallback(async () => {
    const l = await listarPresupuestos();
    setLista(l.slice().sort((a, b) => String(b.mes).localeCompare(String(a.mes))));
  }, []);
  useEffect(() => { cargar().catch((x) => msg(x.message, false)); }, [cargar, msg]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      msg((await guardarPresupuesto(f.mes, f.valor)).mensaje);
      setF({ mes: '', valor: '' });
      await cargar();
    } catch (x) { msg(x.message, false); }
  }

  const abrirCalendario = () => { try { mesRef.current.showPicker(); } catch { mesRef.current.focus(); } };
  const anio = String(new Date().getFullYear());
  const pildoras = lista.map((x) => {
    const y = String(x.mes).slice(0, 4), m = MESES[+String(x.mes).slice(5, 7) - 1] || '';
    return <li className="pil" key={x.mes}>{money(x.valor).replace('$', '$ ')}&nbsp; {cap(m)}{y !== anio ? ' ' + y : ''}</li>;
  });
  for (let i = pildoras.length; i < 4; i++) pildoras.push(<li className="pil vacio" aria-hidden="true" key={'v' + i} />);

  return (
    <section className="view" id="v-pres-form">
      <form id="f-pres" onSubmit={onSubmit}>
        <div className="row mov-top">
          <button type="button" className="flecha" aria-label="Cerrar" onClick={() => navigate('/presupuesto')}>
            <svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          <button className="crear">Crear</button>
        </div>
        <h2 className="pf-tit">Presupuesto</h2>
        <div className="pf-fila">
          <span className="pf-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M11 14h1v4" /><path d="M16 2v4" /><path d="M3 10h18" /><path d="M8 2v4" /><rect x="3" y="4" width="18" height="18" rx="2" /></svg>
          </span>
          <div className="pf-campo">
            <input type="month" id="mes-pres" name="mes" required aria-label="Selecciona el mes" ref={mesRef}
              value={f.mes} onChange={(e) => setF({ ...f, mes: e.target.value })} />
            <span className="pf-ph" aria-hidden="true">Selecciona el Mes</span>
          </div>
          <button type="button" id="mes-btn" className="pf-cal" aria-label="Abrir calendario" onClick={abrirCalendario}>
            <svg viewBox="0 0 24 24"><path d="M8 2v4" /><path d="M16 2v4" /><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M3 10h18" /><path d="m9 16 2 2 4-4" /></svg>
          </button>
        </div>
        <div className="pf-fila">
          <span className="pf-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M14 9.5h-3a1.75 1.75 0 0 0 0 3.5h2a1.75 1.75 0 0 1 0 3.5h-3.25" /><path d="M12 8v10" /></svg>
          </span>
          <div className="pf-campo">
            <input name="valor" type="number" step="0.01" min="0.01" inputMode="decimal" required
              placeholder="Valor del presupuesto" aria-label="Valor del presupuesto"
              value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} />
          </div>
        </div>
      </form>
      <ul id="lista-pres" className="lista pres-lista">{pildoras}</ul>
    </section>
  );
}
