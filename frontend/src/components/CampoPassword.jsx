import { useState } from 'react';

// Campo de contraseña con el "ojito" para mostrar/ocultar lo escrito.
// Recibe cualquier prop de <input> (name, value, onChange, autoComplete...). El valor sigue saliendo en el FormData del formulario.
export default function CampoPassword({ placeholder = 'Contraseña', ...resto }) {
  const [ver, setVer] = useState(false);
  return (
    <div className="au-pass">
      <input
        className="au-input"
        type={ver ? 'text' : 'password'}
        placeholder={placeholder}
        aria-label={placeholder}
        required
        {...resto}
      />
      <button
        type="button"
        className="au-ojo"
        onClick={() => setVer((v) => !v)}
        aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        aria-pressed={ver}
      >
        {ver ? (
          // ojo abierto (la contraseña se ve)
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : (
          // ojo tachado (la contraseña está oculta)
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
            <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
            <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
            <path d="m2 2 20 20" />
          </svg>
        )}
      </button>
    </div>
  );
}
