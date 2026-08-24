-- ============================================================
-- MOVIMENTE - Ficha tecnica de ejercicios
-- Ejecutar en: Supabase Dashboard -> SQL Editor -> New query -> Run
--
-- NO crea una tabla nueva: extiende la tabla 'ejercicios' que ya existe,
-- para no duplicar la biblioteca ni perder los imagen_url ya cargados.
-- ============================================================

alter table ejercicios
  add column if not exists muscles jsonb default '[]'::jsonb,
  add column if not exists series_default smallint,
  add column if not exists reps_default text,
  add column if not exists tempo text,
  add column if not exists descanso_default smallint,
  add column if not exists notas_tecnicas text,
  add column if not exists advertencias text;

comment on column ejercicios.muscles is
  'Vocabulario CERRADO de musculos (ver src/lib/musculos.js). Los mismos ids se usan como key del mapa anatomico SVG.';
comment on column ejercicios.tempo is
  'Cadencia en 4 tiempos, ej: 3-1-2-0 (excentrica-pausa-concentrica-pausa)';

-- Indice para poder filtrar ejercicios por musculo trabajado
create index if not exists idx_ejercicios_muscles
  on ejercicios using gin (muscles);
