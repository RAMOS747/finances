// Logo de Finances (cuadro azul con el pulso). Se dibuja arriba en TODAS las pantallas sin sesión (lo pone AuthLayout).
export default function AuthLogo() {
  return (
    <div className="au-logo">
      <span className="au-logo-ic">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      </span>
      <b>Finances</b>
    </div>
  );
}
