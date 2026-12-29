// Constancia: cuánto entrena el socio y hace cuánto que no aparece.
// Lo usan el dashboard del socio (su propia racha) y el del entrenador
// (quiénes dejaron de venir), así que la cuenta vive acá y no en cada pantalla.

import { supabase } from './supabase'
import { inicioDeSemana, diaDeHoy } from './semana'

// A partir de estos días sin entrenar, el socio deja de estar al día.
export const DIAS_ENFRIANDOSE = 8
export const DIAS_EN_RIESGO = 15

const UN_DIA_MS = 1000 * 60 * 60 * 24

// Medianoche local, para comparar días enteros y no horas sueltas.
function aMedianoche(fecha) {
  const f = new Date(fecha)
  return new Date(f.getFullYear(), f.getMonth(), f.getDate())
}

// Días enteros desde esa fecha hasta hoy. null si no hay fecha.
export function diasDesde(fechaStr) {
  if (!fechaStr) return null
  return Math.floor((aMedianoche(new Date()) - aMedianoche(fechaStr)) / UN_DIA_MS)
}

export function textoDiasDesde(dias) {
  if (dias === null) return 'Todavía no entrenó'
  if (dias === 0) return 'Entrenó hoy'
  if (dias === 1) return 'Entrenó ayer'
  return `Hace ${dias} días`
}

export function estadoDeSocio(dias) {
  if (dias === null) return { id: 'nunca', etiqueta: 'Todavía no entrenó', color: 'bg-border' }
  if (dias < DIAS_ENFRIANDOSE) return { id: 'al-dia', etiqueta: 'Al día', color: 'bg-piernas' }
  if (dias < DIAS_EN_RIESGO) return { id: 'enfriandose', etiqueta: 'Se está enfriando', color: 'bg-hombros' }
  return { id: 'riesgo', etiqueta: 'En riesgo de abandonar', color: 'bg-pecho' }
}

// Cuántos días distintos de la semana tiene rutina asignada. 0 = sin cronograma.
export function objetivoSemanal(asignaciones = []) {
  const dias = new Set(
    asignaciones.filter((a) => a.dia_semana >= 1 && a.dia_semana <= 7).map((a) => a.dia_semana)
  )
  return dias.size
}

// Qué días de la semana en curso ya entrenó (1 = lunes ... 7 = domingo).
export function diasEntrenadosEstaSemana(sesiones = []) {
  const lunes = inicioDeSemana()
  const dias = new Set()

  sesiones.forEach((s) => {
    const fecha = new Date(s.fecha)
    if (aMedianoche(fecha) >= lunes) dias.add(diaDeHoy(fecha))
  })

  return dias
}

// Semanas seguidas con al menos un entrenamiento, contando hacia atrás.
export function rachaDeSemanas(sesiones = []) {
  const semanas = new Set(sesiones.map((s) => inicioDeSemana(new Date(s.fecha)).getTime()))
  if (semanas.size === 0) return 0

  const cursor = inicioDeSemana()
  // La semana en curso recién empieza: que todavía no haya entrenado no corta
  // la racha, así que en ese caso arrancamos a contar desde la semana pasada.
  if (!semanas.has(cursor.getTime())) cursor.setDate(cursor.getDate() - 7)

  let racha = 0
  while (semanas.has(cursor.getTime())) {
    racha += 1
    cursor.setDate(cursor.getDate() - 7)
  }
  return racha
}

export function resumenConstancia(sesiones = [], asignaciones = []) {
  const entrenados = diasEntrenadosEstaSemana(sesiones)
  const ultima = sesiones.length > 0 ? sesiones[0].fecha : null

  return {
    diasEntrenados: entrenados,
    estaSemana: entrenados.size,
    objetivo: objetivoSemanal(asignaciones),
    racha: rachaDeSemanas(sesiones),
    ultimaSesion: ultima,
    diasSinEntrenar: diasDesde(ultima),
  }
}

// Fecha del último entrenamiento de cada socio, como mapa socio_id → fecha.
// Una consulta chica por socio en paralelo: con la escala de un gimnasio es
// más barato y exacto que traerse el historial completo y filtrarlo acá.
export async function cargarUltimasSesiones(socioIds = []) {
  if (socioIds.length === 0) return {}

  const resultados = await Promise.all(
    socioIds.map((id) =>
      supabase
        .from('sesiones')
        .select('fecha')
        .eq('socio_id', id)
        .eq('completada', true)
        .order('fecha', { ascending: false })
        .limit(1)
    )
  )

  const conError = resultados.find((r) => r.error)
  if (conError) throw conError.error

  const mapa = {}
  socioIds.forEach((id, i) => {
    mapa[id] = resultados[i].data?.[0]?.fecha || null
  })
  return mapa
}
