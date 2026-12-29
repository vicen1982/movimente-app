// Definición de las mediciones antropométricas.
// Vive acá y no dentro de una pantalla porque la usan tanto el entrenador
// (para cargar y ver) como el socio (para ver su propia evolución).

export const GRUPOS_ANTRO = [
  {
    titulo: 'Básicas',
    campos: [
      { key: 'peso_kg', label: 'Peso', unidad: 'kg' },
      { key: 'altura_cm', label: 'Altura', unidad: 'cm' },
    ],
  },
  {
    titulo: 'Composición corporal',
    campos: [
      { key: 'grasa_pct', label: 'Grasa corporal', unidad: '%' },
      { key: 'masa_muscular_kg', label: 'Masa muscular', unidad: 'kg' },
    ],
  },
  {
    titulo: 'Perímetros',
    campos: [
      { key: 'per_pecho_cm', label: 'Pecho', unidad: 'cm' },
      { key: 'per_cintura_cm', label: 'Cintura', unidad: 'cm' },
      { key: 'per_cadera_cm', label: 'Cadera', unidad: 'cm' },
      { key: 'per_brazo_cm', label: 'Brazo', unidad: 'cm' },
      { key: 'per_muslo_cm', label: 'Muslo', unidad: 'cm' },
      { key: 'per_pantorrilla_cm', label: 'Pantorrilla', unidad: 'cm' },
    ],
  },
  {
    titulo: 'Pliegues cutáneos',
    campos: [
      { key: 'pliegue_tricipital_mm', label: 'Tricipital', unidad: 'mm' },
      { key: 'pliegue_subescapular_mm', label: 'Subescapular', unidad: 'mm' },
      { key: 'pliegue_suprailiaco_mm', label: 'Suprailíaco', unidad: 'mm' },
      { key: 'pliegue_abdominal_mm', label: 'Abdominal', unidad: 'mm' },
    ],
  },
]

export const CAMPOS_ANTRO = GRUPOS_ANTRO.flatMap((g) => g.campos)

export const TESTS_FUNCIONALES = [
  { tipo: 'Flexiones máximas', unidad: 'reps' },
  { tipo: 'Sentadillas máximas', unidad: 'reps' },
  { tipo: 'Plancha', unidad: 'seg' },
  { tipo: 'Tocar puntas de pie', unidad: 'cm' },
  { tipo: 'Movilidad de hombro', unidad: 'cm' },
  { tipo: 'Caminata/trote 6 minutos', unidad: 'm' },
  { tipo: 'Burpees en 1 minuto', unidad: 'reps' },
]

export function calcularIMC(peso, altura) {
  if (!peso || !altura) return null
  const alturaM = altura / 100
  return Number((peso / (alturaM * alturaM)).toFixed(1))
}

// Una fecha sola ('2026-03-14') la interpreta JS como medianoche UTC, que en
// Argentina cae el día anterior: mostraría 13 de marzo. Con hora incluida,
// como la guarda Supabase, no hay problema. Desarmamos solo ese caso.
function parsearFecha(fechaStr) {
  if (typeof fechaStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fechaStr)) {
    const [anio, mes, dia] = fechaStr.split('-').map(Number)
    return new Date(anio, mes - 1, dia)
  }
  return new Date(fechaStr)
}

export function formatearFecha(fechaStr) {
  return parsearFecha(fechaStr).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatearFechaCorta(fechaStr) {
  return parsearFecha(fechaStr).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
  })
}

// Mes y año, para encabezar una medición: "marzo 2026"
export function formatearMes(fechaStr) {
  return parsearFecha(fechaStr).toLocaleDateString('es-AR', {
    month: 'long',
    year: 'numeric',
  })
}

// Métricas que se pueden graficar: las del vocabulario de arriba más el IMC,
// que no se carga a mano sino que sale de peso y altura.
export const METRICA_IMC = { key: '_imc', label: 'IMC', unidad: '' }

export function valorMetrica(evaluacion, key) {
  if (key === METRICA_IMC.key) {
    return calcularIMC(evaluacion.peso_kg, evaluacion.altura_cm)
  }
  const v = evaluacion[key]
  return v === null || v === undefined ? null : Number(v)
}

// Devuelve las métricas que tienen al menos un valor cargado, en el orden
// de GRUPOS_ANTRO, con el IMC detrás del peso.
export function metricasDisponibles(evaluaciones = []) {
  const candidatas = [CAMPOS_ANTRO[0], METRICA_IMC, ...CAMPOS_ANTRO.slice(1)]

  return candidatas
    .map((m) => {
      const puntos = evaluaciones
        .map((e) => ({ fecha: e.fecha, valor: valorMetrica(e, m.key) }))
        .filter((p) => p.valor !== null && !Number.isNaN(p.valor))
      return { ...m, puntos }
    })
    .filter((m) => m.puntos.length > 0)
}
