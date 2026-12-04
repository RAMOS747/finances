import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
// El video va en src/assets y se importa: Vite lo empaqueta y le pone un nombre único.
import ilustracion from '../assets/categorias-ilustracion.mp4';

// Signo "+" del cuadro morado
const Mas = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18" /></svg>
);

export default function Categorias() {
  const { cats } = useApp();
  const navigate = useNavigate();
  const n = (t) => cats.filter((c) => c.tipo === t).length + ' Añadidos';
  return (
    <section className="view" id="v-categorias">
      <h2 className="cat-titulo">Categorías</h2>

      <button type="button" className="cat-opcion cat-opcion--gasto" onClick={() => navigate('/categorias/nueva/gasto')}>
        <span className="cat-mas"><Mas /></span>
        <span className="cat-texto"><b>Categorías de gastos</b><span>{n('gasto')}</span></span>
      </button>

      <button type="button" className="cat-opcion cat-opcion--ingreso" onClick={() => navigate('/categorias/nueva/ingreso')}>
        <span className="cat-mas"><Mas /></span>
        <span className="cat-texto"><b>Categorías de Ingresos</b><span>{n('ingreso')}</span></span>
      </button>

      {/* muted + playsInline son obligatorios para que el autoplay funcione (sobre todo en móvil) */}
      <video
        className="cat-ilustracion"
        src={ilustracion}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <p className="cat-lema">¡Crea Categorías a tu medida!</p>
    </section>
  );
}
