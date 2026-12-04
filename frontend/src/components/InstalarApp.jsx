import { useEffect, useState } from 'react';

const CLAVE = 'instalarOcultoHasta';

// Registra el service worker (solo en producción) y muestra el aviso "Instalar app" en Chrome
export default function InstalarApp() {
  const [evento, setEvento] = useState(null);

  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const instalada = window.matchMedia('(display-mode: standalone)').matches;
    let oculto = false;
    try { oculto = Date.now() < Number(localStorage.getItem(CLAVE) || 0); } catch { /* ignorar */ }
    if (instalada || oculto) return;

    const alPoder = (e) => { e.preventDefault(); setEvento(e); };
    const alInstalar = () => setEvento(null);
    window.addEventListener('beforeinstallprompt', alPoder);
    window.addEventListener('appinstalled', alInstalar);
    return () => {
      window.removeEventListener('beforeinstallprompt', alPoder);
      window.removeEventListener('appinstalled', alInstalar);
    };
  }, []);

  if (!evento) return null;

  const ahoraNo = () => {
    // No vuelve a molestar durante 7 días
    try { localStorage.setItem(CLAVE, String(Date.now() + 7 * 24 * 3600 * 1000)); } catch { /* ignorar */ }
    setEvento(null);
  };
  const instalar = async () => {
    evento.prompt();
    await evento.userChoice.catch(() => {});
    setEvento(null);
  };

  return (
    <div className="instalar" role="dialog" aria-label="Instalar aplicación">
      <img src="/icons/icon-192.png" alt="" width="44" height="44" />
      <div className="instalar-tx">
        <b>Instala Finances</b>
        <small>Ábrela desde tu pantalla de inicio</small>
      </div>
      <button className="instalar-si" onClick={instalar}>Instalar</button>
      <button className="instalar-no" aria-label="Ahora no" onClick={ahoraNo}>
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
}
