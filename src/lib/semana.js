// Días del cronograma semanal. 1 = lunes ... 7 = domingo (criterio ISO-8601,
// el mismo que se guarda en asignaciones.dia_semana).

export const DIAS = [
  { n: 1, corto: 'Lun', largo: 'Lunes' },
  { n: 2, corto: 'Mar', largo: 'Martes' },
  { n: 3, corto: 'Mié', largo: 'Miércoles' },
  { n: 4, corto: 'Jue', largo: 'Jueves' },
  { n: 5, corto: 'Vie', largo: 'Viernes' },
  { n: 6, corto: 'Sáb', largo: 'Sábado' },
  { n: 7, corto: 'Dom', largo: 'Domingo' },
]

// getDay() devuelve 0 para domingo; el cronograma usa 7.
export function diaDeHoy(fecha = new Date()) {
  const d = fecha.getDay()
  return d === 0 ? 7 : d
}

export function nombreDia(n, formato = 'largo') {
  return DIAS.find((d) => d.n === n)?.[formato] || ''
}

// Agrupa asignaciones por día. Las que no tienen día caen en 'sinDia'.
export function agruparPorDia(asignaciones = []) {
  const porDia = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }
  const sinDia = []

  asignaciones.forEach((a) => {
    if (a.dia_semana >= 1 && a.dia_semana <= 7) porDia[a.dia_semana].push(a)
    else sinDia.push(a)
  })

  return { porDia, sinDia }
}

// Lunes a las 00:00 de la semana en la que cae esa fecha.
export function inicioDeSemana(fecha = new Date()) {
  const f = new Date(fecha)
  const diff = f.getDate() - (diaDeHoy(f) - 1)
  return new Date(f.getFullYear(), f.getMonth(), diff)
}
