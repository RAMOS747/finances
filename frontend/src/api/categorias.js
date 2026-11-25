import { api } from './client.js';

export const listarCategorias = () => api('/categorias');
export const crearCategoria = (datos) => api('/categorias', { method: 'POST', body: datos });
