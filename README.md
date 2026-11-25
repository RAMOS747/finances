# Finances

    finances/
    ├── backend/    API REST (Node + Express + PostgreSQL)
    └── frontend/   Interfaz (React + Vite)

## Puesta en marcha

1. Base de datos (PostgreSQL):

       createdb -U postgres finances
       psql -U postgres -d finances -f backend/database/schema.sql

2. Backend:

       cd backend
       cp .env.example .env     # edite sus valores reales
       npm install
       npm run dev              # http://localhost:3000

3. Frontend (otra terminal):

       cd frontend
       npm install
       npm run dev              # http://localhost:5173

## Notas
- "Recuperar contraseña" envía un correo con el enlace si configura las variables `SMTP_*` y `MAIL_FROM` en `backend/.env` (vea `backend/.env.example`). Si `SMTP_HOST` queda vacío, el enlace se imprime en la terminal del backend.
- `frontend/legacy-vanilla/` conserva la versión anterior (HTML/CSS/JS puro) solo como referencia.
