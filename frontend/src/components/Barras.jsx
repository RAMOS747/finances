import { money } from '../utils/format.js';

// Diagrama de barras del periodo seleccionado: Gastos, Ingresos y Ganancia (o Pérdida si gastas más de lo que ingresas)
export default function Barras({ ingresos, gastos, children }) {
  const neto = ingresos - gastos;
  const perdida = neto < 0;
  const barras = [
    { k: 'gas', nombre: 'Gastos', valor: gastos, txt: money(gastos) },
    { k: 'ing', nombre: 'Ingresos', valor: ingresos, txt: money(ingresos) },
    { k: perdida ? 'per' : 'gan', nombre: perdida ? 'Pérdida' : 'Ganancia', valor: Math.abs(neto), txt: (perdida ? '−' : '') + money(Math.abs(neto)) },
  ];
  const max = Math.max(...barras.map((b) => b.valor), 0);

  // Área de dibujo (viewBox 160x150): eje en x=14 (izq.) e y=134 (abajo); barras de 28 de ancho
  const BASE = 134, ALTO = 124, ANCHO = 28, SEP = 14, X0 = 28;

  return (
    <div className="dona barras">
      <div className="barras-graf">
        <svg viewBox="0 0 160 150" role="img"
          aria-label={`Gastos ${money(gastos)}, ingresos ${money(ingresos)}, ${perdida ? 'pérdida' : 'ganancia'} ${money(Math.abs(neto))}`}>
          <path d={`M14 6V${BASE}H156`} className="barras-eje" />
          {barras.map((b, i) => {
            const h = max > 0 ? Math.max((b.valor / max) * ALTO, b.valor > 0 ? 4 : 0) : 0;
            return <rect key={b.k} className={'barra-' + b.k} x={X0 + i * (ANCHO + SEP)} y={BASE - h} width={ANCHO} height={h} rx="4" />;
          })}
        </svg>
      </div>
      <div className="barras-lado">
        <ul id="leyenda" className="barras-ley">
          {barras.map((b) => (
            <li key={b.k}>
              <i className={'barra-' + b.k} />
              <span>{b.nombre}<small>{b.txt}</small></span>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}
