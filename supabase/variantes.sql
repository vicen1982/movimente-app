-- ============================================================
-- MOVIMENTE - Regresiones y progresiones de un ejercicio
-- Ejecutar en: Supabase Dashboard -> SQL Editor -> New query -> Run
--
-- Se guarda como jsonb en la misma tabla en vez de crear una tabla de
-- relaciones: las variantes son material didactico del ejercicio, no
-- ejercicios de la biblioteca que se asignen por separado.
--
-- Forma:
-- { "regresiones":  [{ "nombre": "...", "dbId": "...", "descripcion": "..." }],
--   "progresiones": [{ "nombre": "...", "dbId": "...", "descripcion": "..." }] }
-- ============================================================

alter table ejercicios
  add column if not exists variantes jsonb,
  add column if not exists db_id text,
  add column if not exists equipo text,
  add column if not exists nivel text;

comment on column ejercicios.variantes is
  'Regresiones (mas faciles) y progresiones (mas dificiles) del movimiento.';
comment on column ejercicios.db_id is
  'Id en free-exercise-db. Si esta cargado se usa directo para las fotos, sin pasar por el matching por nombre.';
