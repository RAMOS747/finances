import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { listarCategorias } from '../api/categorias.js';
import { useAuth } from './AuthContext.jsx';

const AppContext = createContext(null);

// Estado compartido entre pantallas: categorías, mensajes y filtro del Inicio
export function AppProvider({ children }) {
  const { token } = useAuth();
  const [cats, setCats] = useState([]);
  const [mensaje, setMensaje] = useState({ texto: '', ok: true });
  const [filtro, setFiltro] = useState({ tipo: 'gasto', p: 'dia', ref: new Date(), orden: 'recientes' });
  const timer = useRef();

  // msg(): mensaje verde (ok) durante 0,7 s o rojo (error) durante 5 s (el error necesita tiempo para leerse)
  const msg = useCallback((texto, ok = true) => {
    setMensaje({ texto, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMensaje({ texto: '', ok: true }), ok ? 700 : 5000);
  }, []);

  const recargarCats = useCallback(async () => setCats(await listarCategorias()), []);

  useEffect(() => {
    if (token) recargarCats().catch((x) => msg(x.message, false));
    else setCats([]);
  }, [token, recargarCats, msg]);

  return (
    <AppContext.Provider value={{ cats, recargarCats, mensaje, msg, filtro, setFiltro }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
