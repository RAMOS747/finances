import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav.jsx';

// <main id="app">: zona privada. conNav=false para los formularios (sin menú inferior)
export default function AppLayout({ conNav = true }) {
  return (
    <main id="app">
      <Outlet />
      {conNav && <BottomNav />}
    </main>
  );
}
