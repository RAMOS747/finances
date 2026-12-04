import { useApp } from '../context/AppContext.jsx';

// Zona de mensajes: tarjeta roja (algo salió mal) o verde claro (todo bien).
// Todas las pantallas la usan con msg(texto) / msg(texto, false) del AppContext.
export default function Mensaje() {
  const { mensaje } = useApp();
  const { texto, ok } = mensaje;
  return (
    <div id="msg">
      {texto && (
        <div key={texto + ok} className={'toast ' + (ok ? 'toast--ok' : 'toast--err')} role={ok ? 'status' : 'alert'}>
          <span className="toast-ic" aria-hidden="true">
            {ok ? (
              <svg viewBox="0 0 24 24"><path d="M6.5 12.5l4 4 7-8" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="tri"><path d="M12 3.2L21.6 20H2.4z" /><path d="M12 9.5v5M12 17.4v.1" className="adm" /></svg>
            )}
          </span>
          <span className="toast-tx">{texto}</span>
        </div>
      )}
    </div>
  );
}
