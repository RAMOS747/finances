// Formato de dinero colombiano: 2000000 -> "$2.000.000"
export const money = (n) => '$' + Number(n).toLocaleString('es-CO', { maximumFractionDigits: 0 });

// Date -> "AAAA-MM-DD" (fecha local)
export const iso = (d) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

export const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
export const MES3 = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
export const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const inicial = (n) => (Array.from(String(n ?? '').trim())[0] || '?').toLocaleUpperCase('es');

// Color del icono sobre un fondo: casi negro si el fondo es claro, blanco si es oscuro
export const tinta = (h) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
  if (!m) return '#fff';
  const n = parseInt(m[1], 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150 ? '#0b0d14' : '#fff';
};

// Suma los totales de las filas de tipo t ('gasto' | 'ingreso') en una respuesta de /resumen
export const sum = (r, t) => r.filter((x) => x.tipo === t).reduce((s, x) => s + Number(x.total), 0);

// Símbolos y colores que se ofrecen al crear una categoría
export const SIM = ['piggy-bank', 'users-round', 'hard-hat', 'car', 'lollipop'];
export const COL = ['#ffacf2', '#aec1ff', '#d89dff', '#ffcea0', '#a3ffa0', '#ffe86b'];
