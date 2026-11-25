import { useApp } from '../context/AppContext.jsx';

// Zona de mensajes (clases #msg.ok / #msg.err de global.css)
export default function Mensaje() {
  const { mensaje } = useApp();
  return <div id="msg" className={mensaje.texto ? (mensaje.ok ? 'ok' : 'err') : ''}>{mensaje.texto}</div>;
}
