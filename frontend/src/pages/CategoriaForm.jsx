import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { crearCategoria } from '../api/categorias.js';
import { useApp } from '../context/AppContext.jsx';
import { SIM, COL, tinta } from '../utils/format.js';
import { ICON_GROUPS } from '../utils/icons.js';
import Icono from '../components/Icono.jsx';

const X = (n) => <svg viewBox="0 0 24 24" width={n} height={n}><path d="M5 5l14 14M19 5L5 19" /></svg>;

// Crear categoría de gastos o ingresos (/categorias/nueva/:tipo)
export default function CategoriaForm() {
  const { tipo } = useParams();
  const navigate = useNavigate();
  const { cats, recargarCats, msg } = useApp();
  const [sel, setSel] = useState({ icono: SIM[0], color: COL[0], extra: null });
  const [nombre, setNombre] = useState('');
  const [picker, setPicker] = useState(false);

  // Escape cierra el selector de símbolos
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setPicker(false);
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await crearCategoria({ nombre, tipo, color: sel.color, icono: sel.icono });
      msg('Categoría guardada');
      await recargarCats();
      setNombre('');
    } catch (x) { msg(x.message, false); }
  }

  const elegirDelPicker = (n) => {
    setSel((s) => ({ ...s, icono: n, extra: SIM.slice(0, 4).includes(n) ? s.extra : n }));
    setPicker(false);
  };
  const fila = SIM.slice(0, 4).concat(sel.extra || SIM[4]);

  return (
    <section className="view" id="v-cat-form">
      <form id="f-cat" onSubmit={onSubmit}>
        <div className="row mov-top">
          <button type="button" className="flecha" aria-label="Cerrar" onClick={() => navigate('/categorias')}>{X(26)}</button>
          <button className="crear">Crear</button>
        </div>
        <div className="row2">
          <span id="previo" className="ic big" style={{ background: sel.color, color: tinta(sel.color) }}><Icono nombre={sel.icono} /></span>
          <input name="nombre" id="cat-nombre" placeholder="Nombre de la categoría" required maxLength={30}
            autoComplete="off" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>
        <small className="lbl">Símbolo</small>
        <div id="simbolos" className="fila">
          {fila.map((s) => (
            <button type="button" key={s} className={'dot ' + (s === sel.icono ? 'on' : '')} aria-label={s}
              onClick={() => setSel({ ...sel, icono: s })}><Icono nombre={s} /></button>
          ))}
          <button type="button" className="dot plus" aria-label="Más símbolos" onClick={() => setPicker(true)}>
            <svg viewBox="4 4 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
          </button>
        </div>
        <small className="lbl">Color</small>
        <div id="colores" className="fila">
          {COL.map((c) => (
            <button type="button" key={c} className={'dot ' + (c === sel.color ? 'on' : '')} style={{ background: c }}
              onClick={() => setSel({ ...sel, color: c })} />
          ))}
        </div>
      </form>

      <div className="panel sheet">
        <h3 id="cat-titulo">Categorías de {tipo === 'gasto' ? 'Gastos' : 'Ingresos'}</h3>
        <div id="grid-cats" className="grid">
          {cats.filter((c) => c.tipo === tipo).map((c) => (
            <div className="gc" key={c.id}>
              <span className="ic big" style={{ background: c.color, color: tinta(c.color) }}><Icono nombre={c.icono} /></span>{c.nombre}
            </div>
          ))}
        </div>
      </div>

      <div id="picker" hidden={!picker} onClick={(e) => e.target.id === 'picker' && setPicker(false)}>
        <div className="sheet-pick">
          <div className="row">
            <h3>Elige un símbolo</h3>
            <button type="button" className="flecha" id="cerrar-picker" aria-label="Cerrar" onClick={() => setPicker(false)}>{X(24)}</button>
          </div>
          <div id="picker-grid">
            {ICON_GROUPS.map(([t, l]) => (
              <div key={t}>
                <h4 className="pg-t">{t}</h4>
                <div className="pg">
                  {l.map((n) => (
                    <button type="button" key={n} className={'dot ' + (n === sel.icono ? 'on' : '')} aria-label={n}
                      onClick={() => elegirDelPicker(n)}><Icono nombre={n} /></button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
