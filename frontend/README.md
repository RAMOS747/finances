# Frontend (React + Vite)

    npm install
    npm run dev      # http://localhost:5173  (el proxy envía /api al backend en :3000)

## Dónde quedó cada pantalla (migración desde legacy-vanilla/)

| Pantalla original (index.html)      | Ruta React                  | Archivo                    |
|-------------------------------------|-----------------------------|----------------------------|
| Bienvenida                          | /                           | pages/Bienvenida.jsx       |
| Login / Registro / Recuperar / Nueva| /login /registro /recuperar /restablecer | pages/*.jsx   |
| v-inicio                            | /inicio                     | pages/Inicio.jsx           |
| v-mov-form                          | /movimiento, /movimiento/:id| pages/MovimientoForm.jsx   |
| v-categorias                        | /categorias                 | pages/Categorias.jsx       |
| v-cat-form                          | /categorias/nueva/:tipo     | pages/CategoriaForm.jsx    |
| v-presupuesto                       | /presupuesto                | pages/Presupuesto.jsx      |
| v-pres-form                         | /presupuesto/editar         | pages/PresupuestoForm.jsx  |
| v-usuario                           | /usuario                    | pages/Perfil.jsx           |
| v-consejos                          | /consejos                   | pages/Consejos.jsx         |

- `src/api/`      una función por endpoint del backend
- `src/context/`  AuthContext (sesión) y AppContext (categorías, mensajes, filtro del Inicio)
- `src/utils/`    dinero, fechas, periodos e iconos Lucide
- `src/styles/global.css` es tu CSS original, sin cambios

`legacy-vanilla/` es tu app anterior (HTML/CSS/JS puro), conservada solo como referencia.
Puedes borrarla cuando ya no la necesites.
