-- Ejecutar sobre la base "finances":  psql -U postgres -d finances -f schema.sql
CREATE EXTENSION IF NOT EXISTS citext;
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TYPE tipo_movimiento AS ENUM ('gasto','ingreso');

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;

CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(100) NOT NULL CHECK (length(trim(nombre)) > 0),
  correo CITEXT NOT NULL UNIQUE CHECK (correo ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_usuarios_upd BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE tokens_recuperacion (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expira_en TIMESTAMPTZ NOT NULL,
  usado_en TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE categorias (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,  -- NULL = predeterminada
  nombre VARCHAR(50) NOT NULL CHECK (length(trim(nombre)) > 0),
  tipo tipo_movimiento NOT NULL,
  color CHAR(7) NOT NULL CHECK (color ~ '^#[0-9A-Fa-f]{6}$'),
  icono VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX uq_cat_usuario ON categorias (usuario_id, lower(nombre), tipo) WHERE usuario_id IS NOT NULL;
CREATE UNIQUE INDEX uq_cat_global ON categorias (lower(nombre), tipo) WHERE usuario_id IS NULL;

CREATE TABLE movimientos (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  categoria_id BIGINT NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
  tipo tipo_movimiento NOT NULL,
  valor NUMERIC(14,2) NOT NULL CHECK (valor > 0),
  fecha DATE NOT NULL,
  descripcion VARCHAR(255),
  eliminado_en TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_mov_upd BEFORE UPDATE ON movimientos FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_mov_usuario_fecha ON movimientos (usuario_id, fecha DESC) WHERE eliminado_en IS NULL;

CREATE OR REPLACE FUNCTION validar_movimiento() RETURNS trigger AS $$
DECLARE c categorias%ROWTYPE;
BEGIN
  SELECT * INTO c FROM categorias WHERE id = NEW.categoria_id;
  IF c.tipo <> NEW.tipo THEN RAISE EXCEPTION 'La categoría no corresponde al tipo de movimiento'; END IF;
  IF c.usuario_id IS NOT NULL AND c.usuario_id <> NEW.usuario_id THEN RAISE EXCEPTION 'Categoría no válida'; END IF;
  RETURN NEW;
END; $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_mov_valida BEFORE INSERT OR UPDATE ON movimientos FOR EACH ROW EXECUTE FUNCTION validar_movimiento();

CREATE TABLE presupuestos (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  mes DATE NOT NULL CHECK (mes = date_trunc('month', mes)::date),
  valor NUMERIC(14,2) NOT NULL CHECK (valor > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (usuario_id, mes)
);
CREATE TRIGGER trg_pres_upd BEFORE UPDATE ON presupuestos FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE notificaciones (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo VARCHAR(30) NOT NULL,
  mensaje TEXT NOT NULL,
  fecha DATE NOT NULL DEFAULT current_date,
  UNIQUE (usuario_id, tipo, fecha)
);

CREATE TABLE consejos (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL,
  explicacion TEXT NOT NULL,
  tema VARCHAR(30) NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT true
);

CREATE VIEW v_estado_presupuesto AS
SELECT p.usuario_id, p.mes, p.valor AS presupuesto,
       COALESCE(g.gastado,0) AS gastado,
       p.valor - COALESCE(g.gastado,0) AS disponible,
       COALESCE(g.gastado,0) > p.valor AS excedido
FROM presupuestos p
LEFT JOIN (SELECT usuario_id, date_trunc('month', fecha)::date AS mes, SUM(valor) AS gastado
           FROM movimientos WHERE tipo='gasto' AND eliminado_en IS NULL GROUP BY 1,2) g
  ON g.usuario_id = p.usuario_id AND g.mes = p.mes;

-- Categorías predeterminadas (usuario_id NULL = de todos). El icono es el NOMBRE de un icono Lucide de public/icons.js y el color sale de la paleta de la app,
-- así se ven igual que las categorías que crea el usuario.
INSERT INTO categorias (usuario_id,nombre,tipo,color,icono) VALUES
 (NULL,'Trabajo','ingreso','#a3ffa0','briefcase'),(NULL,'Negocio','ingreso','#aec1ff','store'),
 (NULL,'Inversiones','ingreso','#ffe86b','trending-up'),(NULL,'Casa','gasto','#ffcea0','house'),
 (NULL,'Vehiculo','gasto','#d89dff','car'),(NULL,'Antojos','gasto','#ffacf2','cookie');

INSERT INTO consejos (titulo,explicacion,tema) VALUES
 ('Págate primero','Separa un porcentaje de tu ingreso para ahorrar apenas lo recibas, antes de gastar.','ahorro'),
 ('Fondo de emergencia','Apunta a reunir de 3 a 6 meses de gastos básicos para imprevistos.','ahorro'),
 ('Anota todo','Registrar cada gasto, incluso los pequeños, te muestra a dónde se va tu dinero.','planificacion'),
 ('Regla 50/30/20','Destina 50% a necesidades, 30% a deseos y 20% a ahorro o deudas como punto de partida.','presupuesto'),
 ('Revisa tu presupuesto cada semana','Comparar lo gastado con lo planeado permite corregir a tiempo.','presupuesto'),
 ('Evita deudas de consumo caras','Prioriza pagar primero las deudas con mayor interés.','manejo_responsable');


UPDATE consejos c SET titulo = v.titulo, explicacion = v.explicacion
FROM (VALUES
 (1,'Págate primero','Separa un porcentaje de tu ingreso para ahorrar apenas lo recibas, antes de gastar.'),
 (2,'Fondo de emergencia','Apunta a reunir de 3 a 6 meses de gastos básicos para imprevistos.'),
 (3,'Anota todo','Registrar cada gasto, incluso los pequeños, te muestra a dónde se va tu dinero.'),
 (4,'Regla 50/30/20','Destina 50% a necesidades, 30% a deseos y 20% a ahorro o deudas como punto de partida.'),
 (5,'Revisa tu presupuesto cada semana','Comparar lo gastado con lo planeado permite corregir a tiempo.'),
 (6,'Evita deudas de consumo caras','Prioriza pagar primero las deudas con mayor interés.')
) AS v(id,titulo,explicacion) WHERE c.id = v.id;

UPDATE categorias c SET nombre = v.nombre, icono = v.icono
FROM (VALUES
 (1,'Trabajo','💼'),(2,'Negocio','🏪'),(3,'Inversiones','📈'),
 (4,'Casa','🏠'),(5,'Vehiculo','🚗'),(6,'Antojos','🍪')
) AS v(id,nombre,icono) WHERE c.id = v.id AND c.usuario_id IS NULL;