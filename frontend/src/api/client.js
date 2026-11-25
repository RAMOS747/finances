// Única puerta de comunicación con el backend
const BASE = import.meta.env.VITE_API_URL || '/api';

export async function api(url, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const r = await fetch(BASE + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
    body: body && JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && token) {
    localStorage.removeItem('token');
    window.location.href = '/';
  }
  if (!r.ok) throw new Error(d.error || 'Error');
  return d;
}
