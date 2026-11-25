import { useNavigate } from 'react-router-dom';

// Pantalla de bienvenida: presentación + elegir entre iniciar sesión o registrarse (el logo lo pone AuthLayout)
export default function Bienvenida() {
  const navigate = useNavigate();
  return (
    <div id="bienvenida">
      <h1 className="au-hero-tit">El hábito que transforma tus finanzas.</h1>
      <p className="au-hero-sub">Registra tus gastos e ingresos, en segundos y alcanza tus metas.</p>

      {/* Gráfica de ejemplo (solo decorativa) */}
      <div className="au-graf">
        <svg viewBox="0 0 300 100" role="img" aria-label="Ejemplo de gráfica de crecimiento">
          <line x1="0" y1="96" x2="300" y2="96" stroke="#2a2f3d" strokeWidth="1" />
          <polyline points="0,86 40,70 90,72 135,48 180,56 235,22 292,12" fill="none" stroke="#2f5bff" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="292" cy="12" r="4.5" fill="#fff" stroke="#2f5bff" strokeWidth="2" />
        </svg>
        <div className="au-fechas"><small>1 sep</small><small>8</small><small>15</small><small>22</small><small>30 sep</small></div>
      </div>

      <div className="au-acciones">
        <button className="au-btn" onClick={() => navigate('/login')}>Iniciar Sesión</button>
        <button className="au-btn au-btn--claro" onClick={() => navigate('/registro')}>Registrarse</button>
      </div>
      <p className="au-legal">Al abrir cuenta aceptas los términos y el aviso de privacidad.</p>
    </div>
  );
}
