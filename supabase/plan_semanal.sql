-- ============================================================
-- MOVIMENTE - Cronograma semanal por socio
-- Ejecutar en: Supabase Dashboard -> SQL Editor -> New query -> Run
--
-- NO crea una tabla nueva: le agrega el dia a las asignaciones que ya
-- existen. Las asignaciones viejas quedan con dia_semana NULL, que
-- significa "disponible cualquier dia" (el comportamiento de siempre).
--
-- 1 = lunes ... 7 = domingo (mismo criterio que ISO-8601)
-- ============================================================

alter table asignaciones
  add column if not exists dia_semana smallint
    check (dia_semana between 1 and 7);

comment on column asignaciones.dia_semana is
  'Dia del cronograma semanal: 1 lunes .. 7 domingo. NULL = sin dia fijo.';

-- Un socio puede repetir la misma rutina en varios dias (ej: full body
-- lunes, miercoles y viernes), pero no dos veces el mismo dia.
create unique index if not exists idx_asignacion_socio_dia_rutina
  on asignaciones (socio_id, dia_semana, rutina_id)
  where activa and dia_semana is not null;

create index if not exists idx_asignaciones_socio_dia
  on asignaciones (socio_id, dia_semana)
  where activa;
