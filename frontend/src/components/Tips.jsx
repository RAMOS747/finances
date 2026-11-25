import { useEffect, useRef, useState } from 'react';
import { listarConsejos } from '../api/consejos.js';

// Consejos que giran cada 10 segundos dentro de la tarjeta azul
export default function Tips() {
  const [tips, setTips] = useState(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animar, setAnimar] = useState(false);
  const idx = useRef(0);

  useEffect(() => { listarConsejos().then(setTips).catch(() => setTips([])); }, []);

  useEffect(() => {
    if (!tips || tips.length < 2) return;
    const t = setInterval(() => {
      const viejo = idx.current;
      idx.current = (viejo + 1) % tips.length;
      setPrev(viejo); setI(idx.current); setAnimar(true);
    }, 10000);
    return () => clearInterval(t);
  }, [tips]);

  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 700);
    return () => clearTimeout(t);
  }, [prev]);

  if (!tips) return <div id="tips" className="tips" />;
  if (!tips.length) return <div id="tips" className="tips"><div className="tip">Aún no hay consejos disponibles</div></div>;
  const txt = (t) => <><b>{t.titulo}:</b><br />{t.explicacion}</>;
  return (
    <div id="tips" className="tips">
      {prev !== null && <div key={'v' + prev} className="tip sale">{txt(tips[prev])}</div>}
      <div key={'n' + i} className={'tip' + (animar ? ' entra' : '')}>{txt(tips[i])}</div>
    </div>
  );
}
