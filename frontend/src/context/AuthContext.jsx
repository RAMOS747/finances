import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const iniciarSesion = (t) => { localStorage.setItem('token', t); setToken(t); };
  const cerrarSesion = () => { localStorage.removeItem('token'); setToken(null); };

  return (
    <AuthContext.Provider value={{ token, autenticado: !!token, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
