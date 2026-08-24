// Vocabulario CERRADO de músculos.
// Estos ids son el puente entre la base de datos y el mapa anatómico:
// el mismo string que se guarda en ejercicios.muscles se usa como key del SVG.
// No agregar músculos acá sin agregar también su path en MapaAnatomico.jsx.

export const MUSCULOS = {
  // Tren inferior
  cuadriceps: { label: 'Cuádriceps', zona: 'piernas' },
  isquiotibiales: { label: 'Isquiotibiales', zona: 'piernas' },
  gluteos: { label: 'Glúteos', zona: 'piernas' },
  aductores: { label: 'Aductores', zona: 'piernas' },
  abductores: { label: 'Abductores', zona: 'piernas' },
  gemelos: { label: 'Gemelos', zona: 'piernas' },
  soleo: { label: 'Sóleo', zona: 'piernas' },

  // Zona media
  core: { label: 'Core', zona: 'core' },
  oblicuos: { label: 'Oblicuos', zona: 'core' },
  transverso: { label: 'Transverso', zona: 'core', profundo: true },
  lumbar: { label: 'Lumbares', zona: 'core' },
  psoas: { label: 'Psoas', zona: 'core', profundo: true },

  // Espalda
  dorsales: { label: 'Dorsales', zona: 'espalda' },
  trapecio: { label: 'Trapecio', zona: 'espalda' },
  romboides: { label: 'Romboides', zona: 'espalda' },

  // Tren superior
  pectoral: { label: 'Pectoral', zona: 'pecho' },
  deltoides: { label: 'Deltoides', zona: 'hombros' },
  biceps: { label: 'Bíceps', zona: 'brazos' },
  triceps: { label: 'Tríceps', zona: 'brazos' },
  antebrazos: { label: 'Antebrazos', zona: 'brazos' },

  // Sistémico
  cardio: { label: 'Cardiovascular', zona: 'cardio', profundo: true },
}

export const IDS_MUSCULOS = Object.keys(MUSCULOS)

export function esMusculoValido(id) {
  return Object.prototype.hasOwnProperty.call(MUSCULOS, id)
}

export function etiquetaMusculo(id) {
  return MUSCULOS[id]?.label || id
}

// Filtra un array dejando solo ids del vocabulario, sin duplicados
export function normalizarMusculos(lista) {
  if (!Array.isArray(lista)) return []
  return [...new Set(lista.filter(esMusculoValido))]
}

// free-exercise-db usa su propio vocabulario en inglés (17 músculos).
// Este mapa lo traduce al nuestro. 'neck' se absorbe en trapecio.
const MAPA_DESDE_DB = {
  quadriceps: 'cuadriceps',
  hamstrings: 'isquiotibiales',
  glutes: 'gluteos',
  adductors: 'aductores',
  abductors: 'abductores',
  calves: 'gemelos',
  abdominals: 'core',
  'lower back': 'lumbar',
  lats: 'dorsales',
  traps: 'trapecio',
  neck: 'trapecio',
  'middle back': 'romboides',
  chest: 'pectoral',
  shoulders: 'deltoides',
  biceps: 'biceps',
  triceps: 'triceps',
  forearms: 'antebrazos',
}

export function traducirMusculosDb(musculosEnIngles) {
  if (!Array.isArray(musculosEnIngles)) return []
  return normalizarMusculos(musculosEnIngles.map((m) => MAPA_DESDE_DB[m]).filter(Boolean))
}

// Grupo muscular de la app (enum de la tabla ejercicios) → músculos sugeridos.
// Sirve de fallback cuando un ejercicio todavía no tiene muscles cargados.
export const MUSCULOS_POR_GRUPO = {
  pecho: ['pectoral', 'deltoides', 'triceps'],
  espalda: ['dorsales', 'trapecio', 'romboides', 'biceps'],
  piernas: ['cuadriceps', 'isquiotibiales', 'gluteos', 'gemelos'],
  hombros: ['deltoides', 'trapecio'],
  brazos: ['biceps', 'triceps', 'antebrazos'],
  core: ['core', 'oblicuos', 'lumbar'],
  cardio: ['cardio'],
  otro: [],
}
