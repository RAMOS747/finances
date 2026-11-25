import { iso, MESES, MES3, DIAS, cap } from './format.js';

// Rango [a, b) del periodo ('dia' | 'semana' | 'mes' | 'anio') alrededor de la fecha ref
export function rango(p, ref) {
  const d = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  let a = new Date(d), b = new Date(d);
  if (p === 'dia') b.setDate(d.getDate() + 1);
  else if (p === 'semana') {
    a.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    b = new Date(a); b.setDate(a.getDate() + 7);
  } else if (p === 'mes') {
    a = new Date(d.getFullYear(), d.getMonth(), 1);
    b = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  } else {
    a = new Date(d.getFullYear(), 0, 1);
    b = new Date(d.getFullYear() + 1, 0, 1);
  }
  return { a, b };
}

// Nueva fecha de referencia al mover n periodos
export function mover(p, ref, n) {
  const d = new Date(ref);
  if (p === 'dia') d.setDate(d.getDate() + n);
  else if (p === 'semana') d.setDate(d.getDate() + 7 * n);
  else if (p === 'mes') d.setMonth(d.getMonth() + n, 1);
  else d.setFullYear(d.getFullYear() + n);
  return d;
}

export function etiqueta(p, ref) {
  const { a, b } = rango(p, ref);
  if (p === 'dia')
    return (iso(ref) === iso(new Date()) ? 'Hoy, ' : '') + `${ref.getDate()} de ${MES3[ref.getMonth()]}, ${DIAS[ref.getDay()]}`;
  if (p === 'semana') {
    const f = new Date(b); f.setDate(b.getDate() - 1);
    return `${a.getDate()} ${MES3[a.getMonth()]} – ${f.getDate()} ${MES3[f.getMonth()]}`;
  }
  return p === 'mes' ? cap(MESES[ref.getMonth()]) + ' ' + ref.getFullYear() : '' + ref.getFullYear();
}
