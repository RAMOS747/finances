import { Outlet } from 'react-router-dom';
import Mensaje from './Mensaje.jsx';

// Marco tipo celular + zona de mensajes (igual que <div id="phone"> del HTML original)
export default function RootLayout() {
  return (
    <div id="phone">
      <Mensaje />
      <Outlet />
    </div>
  );
}
