import { ICONS } from '../utils/icons.js';
import { esc } from '../utils/esc.js';

// Dibuja un icono Lucide por nombre. Si no existe (p. ej. un emoji viejo) muestra el texto corto o un punto.
export default function Icono({ nombre }) {
  if (Object.prototype.hasOwnProperty.call(ICONS, nombre))
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
        strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[nombre] }} />
    );
  return <>{esc(nombre && nombre.length <= 4 ? nombre : '•')}</>;
}
