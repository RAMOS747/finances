import { api } from './client.js';

export const estadoPresupuesto = (mes) => api('/presupuesto?mes=' + mes);
export const guardarPresupuesto = (mes, valor) => api('/presupuesto', { method: 'PUT', body: { mes, valor } });
export const listarPresupuestos = () => api('/presupuestos');
export const notificaciones = () => api('/notificaciones');
