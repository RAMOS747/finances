import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { autenticado } = useAuth();
  return autenticado ? children : <Navigate to="/" replace />;
}
