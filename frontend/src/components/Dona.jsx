import { money } from '../utils/format.js';

// Dona de porcentajes por categoría + leyenda
export default function Dona({ filas, total, tipo, children }) {
  const C = 2 * Math.PI * 70;
  let off = 0;
  return (
    <div className="dona">
      <div id="donut">
        <svg viewBox="0 0 180 180">
          <circle r="58" cx="90" cy="90" className="dona-centro" />
          {total
            ? filas.map((x) => {
                const len = (Number(x.total) / total) * C;
                const trazo = Math.max(len - 2, 0);
                const el = (
                  <circle key={x.categoria} r="70" cx="90" cy="90" fill="none" stroke={x.color} strokeWidth="28"
                    strokeDasharray={`${trazo} ${C - trazo}`} strokeDashoffset={-off} transform="rotate(-90 90 90)" />
                );
                off += len;
                return el;
              })
            : <circle r="70" cx="90" cy="90" fill="none" stroke="#2a3040" strokeWidth="28" />}
          <text x="90" y="84" className="dl">{tipo === 'gasto' ? 'Gastado' : 'Ingresado'}</text>
          <text x="90" y="106" className="dv">{money(total)}</text>
        </svg>
      </div>
      <div>
        <ul id="leyenda">
          {filas.length
            ? filas.map((x) => (
                <li key={x.categoria}><i style={{ background: x.color }} />{x.categoria} · {Math.round((x.total / total) * 100)}%</li>
              ))
            : <li>No hay registros disponibles</li>}
        </ul>
        {children}
      </div>
    </div>
  );
}
