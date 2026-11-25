import { Navigate, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLogo from './AuthLogo.jsx';

// <section id="auth">: pantallas sin sesión (bienvenida, login, registro, recuperar, nueva contraseña)
export default function AuthLayout() {
  const { autenticado } = useAuth();
  const { pathname } = useLocation();
  const [params] = useSearchParams();

  // Enlace antiguo de recuperación: /?token=...
  if (pathname === '/' && params.get('token')) return <Navigate to={'/restablecer?token=' + params.get('token')} replace />;
  // Con sesión iniciada se entra directo a Inicio
  if (autenticado && pathname !== '/restablecer') return <Navigate to="/inicio" replace />;

  return (
    <section id="auth">
      <AuthLogo />
      <Outlet />
    </section>
  );
}
