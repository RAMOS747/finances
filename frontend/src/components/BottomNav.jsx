import { useLocation, useNavigate } from 'react-router-dom';

const ITEMS = [
  { to: '/inicio', texto: 'Inicio', d: ['M3 11l9-8 9 8', 'M5 10v10h5v-6h4v6h5V10'] },
  { to: '/categorias', texto: 'Categorías', d: ['M8 20V4M4 8l4-4 4 4', 'M16 4v16M12 16l4 4 4-4'] },
  { to: '/presupuesto', texto: 'Presupuesto', d: ['M6 21V4', 'M6 4h12l-2 4 2 4H6'] },
  { to: '/usuario', texto: 'Usuario', d: ['M4 8h10M18 8h2M4 16h2M10 16h10'], circles: [[16, 8], [8, 16]] },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <nav id="nav">
      {ITEMS.map((i) => (
        <button key={i.to} className={pathname === i.to ? 'on' : ''} onClick={() => navigate(i.to)}>
          <svg viewBox="0 0 24 24">
            {i.d.map((p) => <path key={p} d={p} />)}
            {i.circles?.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="2" />)}
          </svg>
          <span>{i.texto}</span>
        </button>
      ))}
    </nav>
  );
}
