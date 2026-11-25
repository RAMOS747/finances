import { Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './components/RootLayout.jsx';
import AuthLayout from './components/AuthLayout.jsx';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Bienvenida from './pages/Bienvenida.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Recuperar from './pages/Recuperar.jsx';
import Restablecer from './pages/Restablecer.jsx';
import Inicio from './pages/Inicio.jsx';
import MovimientoForm from './pages/MovimientoForm.jsx';
import Categorias from './pages/Categorias.jsx';
import CategoriaForm from './pages/CategoriaForm.jsx';
import Presupuesto from './pages/Presupuesto.jsx';
import PresupuestoForm from './pages/PresupuestoForm.jsx';
import Perfil from './pages/Perfil.jsx';
import Consejos from './pages/Consejos.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* Sin sesión */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Bienvenida />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/recuperar" element={<Recuperar />} />
          <Route path="/restablecer" element={<Restablecer />} />
        </Route>

        {/* Con sesión y menú inferior */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/presupuesto" element={<Presupuesto />} />
          <Route path="/usuario" element={<Perfil />} />
          <Route path="/consejos" element={<Consejos />} />
        </Route>

        {/* Formularios (sin menú inferior) */}
        <Route element={<ProtectedRoute><AppLayout conNav={false} /></ProtectedRoute>}>
          <Route path="/movimiento" element={<MovimientoForm />} />
          <Route path="/movimiento/:id" element={<MovimientoForm />} />
          <Route path="/categorias/nueva/:tipo" element={<CategoriaForm />} />
          <Route path="/presupuesto/editar" element={<PresupuestoForm />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
