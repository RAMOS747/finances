import { useNavigate } from 'react-router-dom';
// Para cambiar el video: reemplaza el archivo src/assets/bienvenida-ilustracion.mp4 (mismo nombre) y listo.
import ilustracion from '../assets/bienvenida-ilustracion.mp4';

// Pantalla de bienvenida: presentación + elegir entre iniciar sesión o registrarse (el logo lo pone AuthLayout)
export default function Bienvenida() {
  const navigate = useNavigate();
  return (
    <div id="bienvenida">
      <h1 className="au-hero-tit">El hábito que transforma tus finanzas.</h1>
      <p className="au-hero-sub">Registra tus gastos e ingresos, en segundos y alcanza tus metas.</p>

      {/* Video decorativo (muted + playsInline son obligatorios para que el autoplay funcione, sobre todo en móvil) */}
      <div className="au-graf">
        <video
          className="au-video"
          src={ilustracion}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      <div className="au-acciones">
        <button className="au-btn" onClick={() => navigate('/login')}>Iniciar Sesión</button>
        <button className="au-btn au-btn--claro" onClick={() => navigate('/registro')}>Registrarse</button>
      </div>
      <p className="au-legal">Al abrir cuenta aceptas los términos y el aviso de privacidad.</p>
    </div>
  );
}
