import { traducirMusculosDb } from './musculos'

const CDN = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main'
const URL_CATALOGO = `${CDN}/dist/exercises.json`

export function urlFrame(idDb, frame) {
  return `${CDN}/exercises/${idDb}/${frame}.jpg`
}

// Reglas nombre-en-español -> id del catálogo.
// EL ORDEN IMPORTA: se evalúa de arriba hacia abajo y gana la primera que
// coincide. Las variantes específicas van SIEMPRE antes que las genéricas
// ('curl martillo' antes que 'curl'), y las claves que son subcadena de otra
// palabra van antes que la palabra que las contiene ('caminata' antes que
// 'lateral', porque 'bilateral' contiene 'lateral').
const REGLAS = [
  // --- Piernas ---
  { claves: ['sentadilla bulgara', 'bulgara'], id: 'Dumbbell_Rear_Lunge' },
  { claves: ['sentadilla frontal'], id: 'Front_Squat_Clean_Grip' },
  { claves: ['sentadilla goblet', 'goblet'], id: 'Goblet_Squat' },
  { claves: ['sentadilla'], id: 'Barbell_Squat' },
  { claves: ['peso muerto rumano', 'rumano'], id: 'Romanian_Deadlift' },
  { claves: ['peso muerto sumo'], id: 'Sumo_Deadlift' },
  { claves: ['peso muerto'], id: 'Barbell_Deadlift' },
  { claves: ['prensa de piernas', 'prensa'], id: 'Leg_Press' },
  { claves: ['extension de cuadriceps', 'extension de piernas', 'camilla de cuadriceps'], id: 'Leg_Extensions' },
  { claves: ['curl femoral', 'curl de piernas', 'camilla femoral', 'femoral'], id: 'Lying_Leg_Curls' },
  { claves: ['caminata del granjero', 'caminata'], id: 'Farmers_Walk' },
  { claves: ['zancada', 'estocada', 'desplante', 'lunge'], id: 'Dumbbell_Lunges' },
  { claves: ['hip thrust', 'empuje de cadera'], id: 'Barbell_Hip_Thrust' },
  { claves: ['puente de gluteo', 'puente gluteo'], id: 'Barbell_Glute_Bridge' },
  { claves: ['elevacion de talones', 'gemelos', 'pantorrilla'], id: 'Standing_Calf_Raises' },
  { claves: ['buenos dias'], id: 'Good_Morning' },

  // --- Pecho ---
  { claves: ['press inclinado', 'press banca inclinado'], id: 'Barbell_Incline_Bench_Press_-_Medium_Grip' },
  { claves: ['press declinado'], id: 'Decline_Barbell_Bench_Press' },
  { claves: ['press plano', 'press de banca', 'press banca'], id: 'Barbell_Bench_Press_-_Medium_Grip' },
  { claves: ['apertura', 'vuelo de pecho'], id: 'Dumbbell_Flyes' },
  { claves: ['pec deck', 'peck deck', 'mariposa'], id: 'Butterfly' },
  { claves: ['pullover'], id: 'Straight-Arm_Dumbbell_Pullover' },
  { claves: ['fondos en paralelas', 'fondos de pecho'], id: 'Dips_-_Chest_Version' },
  { claves: ['flexiones de brazos', 'flexiones', 'lagartijas', 'push up', 'push-up'], id: 'Pushups' },

  // --- Espalda ---
  { claves: ['jalon al pecho', 'jalon frontal', 'polea al pecho', 'jalon'], id: 'Wide-Grip_Lat_Pulldown' },
  { claves: ['remo en polea', 'remo sentado', 'remo bajo'], id: 'Seated_Cable_Rows' },
  { claves: ['remo con mancuerna', 'remo unilateral'], id: 'One-Arm_Dumbbell_Row' },
  { claves: ['remo al menton', 'remo alto'], id: 'Smith_Machine_Upright_Row' },
  { claves: ['remo con barra', 'remo'], id: 'Bent_Over_Barbell_Row' },
  { claves: ['dominada supina', 'dominadas supinas'], id: 'Chin-Up' },
  { claves: ['dominada', 'dominadas'], id: 'Wide-Grip_Rear_Pull-Up' },
  { claves: ['encogimiento abdominal'], id: 'Crunches' },
  { claves: ['encogimiento', 'shrug'], id: 'Barbell_Shrug' },
  { claves: ['hiperextension', 'lumbares', 'extension lumbar'], id: 'Hyperextensions_Back_Extensions' },
  { claves: ['face pull', 'jalon a la cara'], id: 'Face_Pull' },

  // --- Hombros ---
  { claves: ['press militar', 'press de hombros', 'press hombro'], id: 'Barbell_Shoulder_Press' },
  { claves: ['press arnold', 'arnold'], id: 'Arnold_Dumbbell_Press' },
  { claves: ['elevacion frontal', 'elevaciones frontales'], id: 'Front_Dumbbell_Raise' },
  { claves: ['vuelo posterior', 'pajaro', 'deltoide posterior'], id: 'Cable_Rear_Delt_Fly' },
  { claves: ['elevacion lateral', 'elevaciones laterales', 'vuelo lateral'], id: 'Side_Lateral_Raise' },

  // --- Brazos ---
  { claves: ['curl martillo', 'martillo'], id: 'Hammer_Curls' },
  { claves: ['curl predicador', 'predicador', 'banco scott', 'scott'], id: 'Preacher_Curl' },
  { claves: ['curl concentrado', 'concentrado'], id: 'Concentration_Curls' },
  { claves: ['curl de muneca', 'muneca'], id: 'Cable_Wrist_Curl' },
  { claves: ['curl con barra', 'curl de biceps', 'curl biceps', 'curl'], id: 'Barbell_Curl' },
  { claves: ['press frances', 'frances', 'rompecraneos'], id: 'EZ-Bar_Skullcrusher' },
  { claves: ['triceps en polea', 'polea de triceps', 'extension de triceps en polea'], id: 'Triceps_Pushdown' },
  { claves: ['extension de triceps', 'patada de triceps'], id: 'Cable_Rope_Overhead_Triceps_Extension' },
  { claves: ['fondos de triceps', 'fondos en banco'], id: 'Bench_Dips' },
  { claves: ['fondos'], id: 'Parallel_Bar_Dip' },
  { claves: ['triceps'], id: 'Triceps_Pushdown' },
  { claves: ['antebrazo'], id: 'Cable_Wrist_Curl' },

  // --- Core ---
  { claves: ['plancha lateral'], id: 'Side_Bridge' },
  { claves: ['plancha', 'plank'], id: 'Plank' },
  { claves: ['giro ruso', 'russian twist', 'torsion'], id: 'Russian_Twist' },
  { claves: ['elevacion de piernas colgado', 'colgado'], id: 'Hanging_Leg_Raise' },
  { claves: ['elevacion de piernas'], id: 'Flat_Bench_Lying_Leg_Raise' },
  { claves: ['abdominales en polea', 'abdominal en polea', 'crunch en polea'], id: 'Cable_Crunch' },
  { claves: ['abdominal', 'abdominales', 'crunch'], id: 'Crunches' },
  { claves: ['escalador', 'mountain climber'], id: 'Mountain_Climbers' },

  // --- Cardio ---
  { claves: ['bicicleta', 'bici'], id: 'Recumbent_Bike' },
  { claves: ['remoergometro', 'remo ergometro'], id: 'Rowing_Stationary' },
  { claves: ['eliptico'], id: 'Elliptical_Trainer' },
]

// Quita acentos y normaliza para que 'Extensión' matchee con 'extension'
function normalizar(texto) {
  return (texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// Devuelve el id del catálogo para un nombre en español, o null si no hay match.
// Deliberadamente NO devuelve "lo más parecido": una foto de otro ejercicio
// enseña una técnica equivocada, y eso es peor que no mostrar nada.
export function buscarIdDb(nombreEjercicio) {
  const nombre = normalizar(nombreEjercicio)
  if (!nombre) return null

  for (const regla of REGLAS) {
    for (const clave of regla.claves) {
      if (nombre.includes(normalizar(clave))) return regla.id
    }
  }
  return null
}

let cachePromesa = null
let cachePorId = null

// El catálogo pesa ~1 MB: se descarga una sola vez por sesión y queda en memoria
export async function cargarCatalogo() {
  if (cachePorId) return cachePorId
  if (cachePromesa) return cachePromesa

  cachePromesa = fetch(URL_CATALOGO)
    .then((res) => {
      if (!res.ok) throw new Error('No se pudo cargar el catálogo de ejercicios')
      return res.json()
    })
    .then((lista) => {
      cachePorId = {}
      lista.forEach((e) => {
        cachePorId[e.id] = e
      })
      return cachePorId
    })
    .catch((err) => {
      cachePromesa = null
      throw err
    })

  return cachePromesa
}

// Datos de referencia de un ejercicio: fotos, instrucciones y músculos ya
// traducidos a nuestro vocabulario cerrado.
// Acepta el nombre en español o, mejor, el id exacto del catálogo cuando el
// ejercicio ya lo trae cargado (columna db_id): así se saltea el matching.
export async function obtenerReferencia(nombreEjercicio, idDbExplicito = null) {
  const idDb = idDbExplicito || buscarIdDb(nombreEjercicio)
  if (!idDb) return null

  const catalogo = await cargarCatalogo()
  const datos = catalogo[idDb]
  if (!datos) return null

  return {
    idDb,
    nombreDb: datos.name,
    equipo: datos.equipment,
    nivel: datos.level,
    mecanica: datos.mechanic,
    instrucciones: datos.instructions || [],
    musculos: traducirMusculosDb([
      ...(datos.primaryMuscles || []),
      ...(datos.secondaryMuscles || []),
    ]),
    musculosPrincipales: traducirMusculosDb(datos.primaryMuscles || []),
    frames: [urlFrame(idDb, 0), urlFrame(idDb, 1)],
  }
}
