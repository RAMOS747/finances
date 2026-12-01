# Despliegue: GitHub + Vercel (2 proyectos) + Neon

Un solo repo, dos proyectos en Vercel (Root Directory `backend` y `frontend`) y la base de datos en Neon.

## 1. Neon (base de datos)
1. Crea el proyecto en Neon y copia la connection string **pooled** (host con `-pooler`, termina en `?sslmode=require`).
2. En **SQL Editor** pega y ejecuta todo `backend/database/schema.sql` (crea extensiones, tablas y datos base).

## 2. Backend en Vercel
1. **Add New > Project** > importa el repo. **Root Directory: `backend`**. Framework: Express/Other (se detecta solo).
2. **Environment Variables**: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN` (provisional: `http://localhost:5173`), `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`.
3. Deploy y prueba `https://TU-BACKEND.vercel.app/api/salud` -> `{"ok":true}`.

## 3. Frontend en Vercel
1. **Add New > Project** > mismo repo. **Root Directory: `frontend`**. Framework: Vite.
2. Variable `VITE_API_URL` = `https://TU-BACKEND.vercel.app/api`
3. Deploy.

## 4. Cerrar el ciclo
1. En el backend cambia `CORS_ORIGIN` a `https://TU-FRONTEND.vercel.app` (sin "/" final).
2. **Redeploy** del backend (las variables solo aplican a deploys nuevos).
3. Prueba: registro, login, recuperar contraseña.

Si cambias `VITE_API_URL`, redespliega el frontend (se incrusta al compilar).
