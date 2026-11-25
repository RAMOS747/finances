import { api } from './client.js';

const q = (desde, hasta) => (desde ? '?' + new URLSearchParams({ desde, hasta }) : '');

export const listarMovimientos = (desde, hasta) => api('/movimientos' + q(desde, hasta));
export const crearMovimiento = (d) => api('/movimientos', { method: 'POST', body: d });
export const actualizarMovimiento = (id, d) => api('/movimientos/' + id, { method: 'PUT', body: d });
export const eliminarMovimiento = (id) => api('/movimientos/' + id, { method: 'DELETE' });
// Sin argumentos = totales de todo el historial
export const resumen = (desde, hasta) => api('/resumen' + q(desde, hasta));
