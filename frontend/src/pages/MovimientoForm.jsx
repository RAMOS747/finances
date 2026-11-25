import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { crearMovimiento, actualizarMovimiento, eliminarMovimiento } from '../api/movimientos.js';
import { useApp } from '../context/AppContext.jsx';
import { iso, tinta } from '../utils/format.js';
import Icono from '../components/Icono.jsx';

const X = <svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 5l14 14M19 5L5 19" /></svg>;

// Crear (/movimiento) o editar (/movimiento/:id) un movimiento
export default function MovimientoForm() {
  const { id } = useParams();
  const m = useLocation().state?.mov;
  const navigate = useNavigate();
  const { cats, filtro, setFiltro, msg } = useApp();

  const [f, setF] = useState(() => ({
    tipo: m?.tipo || filtro.tipo,
    valor: m ? m.valor : '',
    categoria_id: m ? m.categoria_id : '',
    descripcion: m?.descripcion || '',
    fecha: m?.fecha || iso(filtro.ref), // se guarda en el día donde estás posicionado
  }));

  // Si se recarga la página al editar se pierde el movimiento: vuelve a Inicio
  useEffect(() => { if (id && !m) navigate('/inicio', { replace: true }); }, [id, m, navigate]);

  const cambiarTipo = (tipo) =>
    setF((x) => ({ ...x, tipo, categoria_id: cats.some((c) => c.id == x.categoria_id && c.tipo === tipo) ? x.categoria_id : '' }));

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const r = id ? await actualizarMovimiento(id, f) : await crearMovimiento(f);
      msg(r.mensaje);
      setFiltro((x) => ({ ...x, tipo: f.tipo }));
      navigate('/inicio');
    } catch (x) { msg(x.message, false); }
  }

  async function eliminar() {
    if (!confirm('¿Eliminar este movimiento?')) return;
    try { msg((await eliminarMovimiento(id)).mensaje); navigate('/inicio'); }
    catch (x) { msg(x.message, false); }
  }

  return (
    <section className="view" id="v-mov-form">
      <form id="f-mov" onSubmit={onSubmit}>
        <div className="row mov-top">
          <button type="button" className="flecha" aria-label="Cerrar" onClick={() => navigate('/inicio')}>{X}</button>
          <button className="crear" id="crear">{id ? 'Guardar' : 'Crear'}</button>
        </div>
        <div className="tipo-radio">
          {[['gasto', 'Gastos'], ['ingreso', 'Ingresos']].map(([v, t]) => (
            <label key={v}>
              <input type="radio" name="tipo" value={v} checked={f.tipo === v} onChange={() => cambiarTipo(v)} /><span></span>{t}
            </label>
          ))}
        </div>
        <div className="monto">
          <input name="valor" type="number" step="0.01" min="0" inputMode="decimal" placeholder="0"
            value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} />
          <b>COP</b>
        </div>
        <small className="lbl">Categorías</small>
        <div id="cat-grid" className="grid">
          {cats.filter((c) => c.tipo === f.tipo).map((c) => (
            <button type="button" key={c.id} className={'gc2 ' + (c.id == f.categoria_id ? 'on' : '')}
              onClick={() => setF({ ...f, categoria_id: c.id })}>
              <span className="ic big" style={{ background: c.color, color: tinta(c.color) }}><Icono nombre={c.icono} /></span>
              {c.nombre}
            </button>
          ))}
        </div>
        <input name="descripcion" className="coment" placeholder="Comentario"
          value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
        <button type="button" id="eliminar" className="btn rojo" hidden={!id} onClick={eliminar}>Eliminar</button>
      </form>
    </section>
  );
}
