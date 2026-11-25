import { api } from './client.js';

export const login = (datos) => api('/login', { method: 'POST', body: datos });
export const registro = (datos) => api('/registro', { method: 'POST', body: datos });
export const recuperar = (datos) => api('/recuperar', { method: 'POST', body: datos });
export const restablecer = (datos) => api('/restablecer', { method: 'POST', body: datos });
export const perfil = () => api('/perfil');
