// Catálogo curado para importar a la biblioteca del gimnasio.
// Cada entrada trae nombre en español, músculos del vocabulario cerrado
// (ver musculos.js) y el id de free-exercise-db para las fotos de ejecución.
//
// Los músculos NO están escritos a mano: salen de los primaryMuscles /
// secondaryMuscles del catálogo público, traducidos con MAPA_DESDE_DB.

export const CATALOGO = [
  // --- Piernas ---
  { nombre: 'Sentadilla con barra', dbId: 'Barbell_Squat', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos', 'lumbar'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Sentadilla frontal', dbId: 'Front_Squat_Clean_Grip', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'core'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Sentadilla goblet', dbId: 'Goblet_Squat', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos', 'deltoides'], equipo: 'kettlebells', nivel: 'beginner' },
  { nombre: 'Sentadilla búlgara', dbId: 'Dumbbell_Rear_Lunge', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'], equipo: 'dumbbell', nivel: 'intermediate' },
  { nombre: 'Peso muerto', dbId: 'Barbell_Deadlift', grupo: 'piernas',
    muscles: ['lumbar', 'isquiotibiales', 'gluteos', 'cuadriceps', 'dorsales', 'trapecio', 'antebrazos'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Peso muerto rumano', dbId: 'Romanian_Deadlift', grupo: 'piernas',
    muscles: ['isquiotibiales', 'gluteos', 'lumbar', 'gemelos'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Peso muerto sumo', dbId: 'Sumo_Deadlift', grupo: 'piernas',
    muscles: ['isquiotibiales', 'aductores', 'gluteos', 'cuadriceps', 'lumbar', 'trapecio', 'antebrazos'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Prensa de piernas', dbId: 'Leg_Press', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Extensión de cuádriceps', dbId: 'Leg_Extensions', grupo: 'piernas',
    muscles: ['cuadriceps'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Curl femoral acostado', dbId: 'Lying_Leg_Curls', grupo: 'piernas',
    muscles: ['isquiotibiales'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Zancadas con mancuernas', dbId: 'Dumbbell_Lunges', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Hip thrust con barra', dbId: 'Barbell_Hip_Thrust', grupo: 'piernas',
    muscles: ['gluteos', 'isquiotibiales', 'gemelos'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Puente de glúteo', dbId: 'Barbell_Glute_Bridge', grupo: 'piernas',
    muscles: ['gluteos', 'isquiotibiales', 'gemelos'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Elevación de talones de pie', dbId: 'Standing_Calf_Raises', grupo: 'piernas',
    muscles: ['gemelos', 'soleo'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Buenos días', dbId: 'Good_Morning', grupo: 'piernas',
    muscles: ['isquiotibiales', 'gluteos', 'lumbar', 'core'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Caminata del granjero', dbId: 'Farmers_Walk', grupo: 'brazos',
    muscles: ['antebrazos', 'trapecio', 'core', 'gluteos', 'cuadriceps', 'isquiotibiales', 'lumbar'], equipo: 'other', nivel: 'intermediate' },

  // --- Pecho ---
  { nombre: 'Press de banca plano', dbId: 'Barbell_Bench_Press_-_Medium_Grip', grupo: 'pecho',
    muscles: ['pectoral', 'deltoides', 'triceps'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Press inclinado con barra', dbId: 'Barbell_Incline_Bench_Press_-_Medium_Grip', grupo: 'pecho',
    muscles: ['pectoral', 'deltoides', 'triceps'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Press declinado con barra', dbId: 'Decline_Barbell_Bench_Press', grupo: 'pecho',
    muscles: ['pectoral', 'deltoides', 'triceps'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Aperturas con mancuernas', dbId: 'Dumbbell_Flyes', grupo: 'pecho',
    muscles: ['pectoral'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Pec deck (mariposa)', dbId: 'Butterfly', grupo: 'pecho',
    muscles: ['pectoral'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Pullover con mancuerna', dbId: 'Straight-Arm_Dumbbell_Pullover', grupo: 'pecho',
    muscles: ['pectoral', 'dorsales', 'deltoides', 'triceps'], equipo: 'dumbbell', nivel: 'intermediate' },
  { nombre: 'Fondos en paralelas', dbId: 'Dips_-_Chest_Version', grupo: 'pecho',
    muscles: ['pectoral', 'deltoides', 'triceps'], equipo: 'other', nivel: 'intermediate' },
  { nombre: 'Flexiones de brazos', dbId: 'Pushups', grupo: 'pecho',
    muscles: ['pectoral', 'deltoides', 'triceps', 'core'], equipo: 'body only', nivel: 'beginner' },

  // --- Espalda ---
  { nombre: 'Jalón al pecho', dbId: 'Wide-Grip_Lat_Pulldown', grupo: 'espalda',
    muscles: ['dorsales', 'biceps', 'romboides', 'deltoides'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Remo sentado en polea', dbId: 'Seated_Cable_Rows', grupo: 'espalda',
    muscles: ['romboides', 'dorsales', 'biceps', 'deltoides'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Remo con mancuerna', dbId: 'One-Arm_Dumbbell_Row', grupo: 'espalda',
    muscles: ['romboides', 'dorsales', 'biceps', 'deltoides'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Remo con barra', dbId: 'Bent_Over_Barbell_Row', grupo: 'espalda',
    muscles: ['romboides', 'dorsales', 'biceps', 'deltoides', 'lumbar'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Remo al mentón', dbId: 'Smith_Machine_Upright_Row', grupo: 'espalda',
    muscles: ['trapecio', 'deltoides', 'biceps', 'romboides'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Dominadas', dbId: 'Wide-Grip_Rear_Pull-Up', grupo: 'espalda',
    muscles: ['dorsales', 'biceps', 'romboides', 'deltoides'], equipo: 'body only', nivel: 'intermediate' },
  { nombre: 'Dominadas supinas', dbId: 'Chin-Up', grupo: 'espalda',
    muscles: ['dorsales', 'biceps', 'antebrazos', 'romboides'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Encogimientos con barra', dbId: 'Barbell_Shrug', grupo: 'espalda',
    muscles: ['trapecio'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Hiperextensiones lumbares', dbId: 'Hyperextensions_Back_Extensions', grupo: 'core',
    muscles: ['lumbar', 'gluteos', 'isquiotibiales'], equipo: 'other', nivel: 'beginner' },

  // --- Hombros ---
  { nombre: 'Press militar con barra', dbId: 'Barbell_Shoulder_Press', grupo: 'hombros',
    muscles: ['deltoides', 'triceps', 'pectoral', 'trapecio'], equipo: 'barbell', nivel: 'intermediate' },
  { nombre: 'Press Arnold', dbId: 'Arnold_Dumbbell_Press', grupo: 'hombros',
    muscles: ['deltoides', 'triceps'], equipo: 'dumbbell', nivel: 'intermediate' },
  { nombre: 'Elevaciones laterales', dbId: 'Side_Lateral_Raise', grupo: 'hombros',
    muscles: ['deltoides'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Elevaciones frontales', dbId: 'Front_Dumbbell_Raise', grupo: 'hombros',
    muscles: ['deltoides'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Vuelo posterior en polea', dbId: 'Cable_Rear_Delt_Fly', grupo: 'hombros',
    muscles: ['deltoides', 'romboides'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Face pull', dbId: 'Face_Pull', grupo: 'hombros',
    muscles: ['deltoides', 'romboides', 'trapecio'], equipo: 'cable', nivel: 'intermediate' },

  // --- Brazos ---
  { nombre: 'Curl con barra', dbId: 'Barbell_Curl', grupo: 'brazos',
    muscles: ['biceps', 'antebrazos'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Curl martillo', dbId: 'Hammer_Curls', grupo: 'brazos',
    muscles: ['biceps', 'antebrazos'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Curl predicador', dbId: 'Preacher_Curl', grupo: 'brazos',
    muscles: ['biceps'], equipo: 'barbell', nivel: 'beginner' },
  { nombre: 'Curl concentrado', dbId: 'Concentration_Curls', grupo: 'brazos',
    muscles: ['biceps', 'antebrazos'], equipo: 'dumbbell', nivel: 'beginner' },
  { nombre: 'Curl de muñeca', dbId: 'Cable_Wrist_Curl', grupo: 'brazos',
    muscles: ['antebrazos'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Press francés', dbId: 'EZ-Bar_Skullcrusher', grupo: 'brazos',
    muscles: ['triceps', 'antebrazos'], equipo: 'e-z curl bar', nivel: 'beginner' },
  { nombre: 'Tríceps en polea', dbId: 'Triceps_Pushdown', grupo: 'brazos',
    muscles: ['triceps'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Extensión de tríceps sobre la cabeza', dbId: 'Cable_Rope_Overhead_Triceps_Extension', grupo: 'brazos',
    muscles: ['triceps'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Fondos en banco', dbId: 'Bench_Dips', grupo: 'brazos',
    muscles: ['triceps', 'pectoral', 'deltoides'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Fondos en paralelas (tríceps)', dbId: 'Parallel_Bar_Dip', grupo: 'brazos',
    muscles: ['triceps', 'pectoral', 'deltoides'], equipo: 'other', nivel: 'beginner' },

  // --- Core ---
  { nombre: 'Plancha', dbId: 'Plank', grupo: 'core',
    muscles: ['core', 'transverso', 'lumbar'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Plancha lateral', dbId: 'Side_Bridge', grupo: 'core',
    muscles: ['oblicuos', 'core', 'deltoides'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Giro ruso', dbId: 'Russian_Twist', grupo: 'core',
    muscles: ['oblicuos', 'core', 'lumbar'], equipo: 'body only', nivel: 'intermediate' },
  { nombre: 'Elevación de piernas colgado', dbId: 'Hanging_Leg_Raise', grupo: 'core',
    muscles: ['core', 'psoas', 'antebrazos'], equipo: 'body only', nivel: 'expert' },
  { nombre: 'Elevación de piernas en banco', dbId: 'Flat_Bench_Lying_Leg_Raise', grupo: 'core',
    muscles: ['core', 'psoas'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Crunch en polea', dbId: 'Cable_Crunch', grupo: 'core',
    muscles: ['core'], equipo: 'cable', nivel: 'beginner' },
  { nombre: 'Abdominales crunch', dbId: 'Crunches', grupo: 'core',
    muscles: ['core'], equipo: 'body only', nivel: 'beginner' },
  { nombre: 'Escaladores', dbId: 'Mountain_Climbers', grupo: 'core',
    muscles: ['core', 'cuadriceps', 'deltoides', 'pectoral', 'cardio'], equipo: 'body only', nivel: 'beginner' },

  // --- Cardio ---
  { nombre: 'Bicicleta fija', dbId: 'Recumbent_Bike', grupo: 'cardio',
    muscles: ['cardio', 'cuadriceps', 'isquiotibiales', 'gluteos', 'gemelos'], equipo: 'machine', nivel: 'beginner' },
  { nombre: 'Remo ergómetro', dbId: 'Rowing_Stationary', grupo: 'cardio',
    muscles: ['cardio', 'cuadriceps', 'romboides', 'dorsales', 'biceps', 'gluteos', 'isquiotibiales', 'lumbar'], equipo: 'machine', nivel: 'intermediate' },
  { nombre: 'Elíptico', dbId: 'Elliptical_Trainer', grupo: 'cardio',
    muscles: ['cardio', 'cuadriceps', 'isquiotibiales', 'gluteos', 'gemelos'], equipo: 'machine', nivel: 'intermediate' },

  // --- Levantamientos olímpicos (con regresiones y progresiones) ---
  { nombre: 'Arranque (Snatch)', dbId: 'Snatch', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'deltoides', 'trapecio', 'lumbar'], equipo: 'barbell', nivel: 'advanced',
    notas_tecnicas: 'El movimiento olímpico más rápido del mundo. Levantar la barra desde el suelo hasta bloquearla por encima de la cabeza en un solo movimiento fluido y explosivo. Exige potencia, velocidad de caída y gran movilidad articular.',
    advertencias: 'Requiere movilidad de hombro y tobillo. Aprender la técnica con barra vacía antes de agregar carga.',
    variantes: {
      regresiones: [
        { nombre: 'Arranque con mancuerna', dbId: 'One-Arm_Kettlebell_Snatch', descripcion: 'Al usar un objeto unilateral, reduce las exigencias de movilidad simétrica, corrige asimetrías de fuerza y permite concentrarse puramente en la extensión explosiva de la cadera.' },
        { nombre: 'Arranque colgado (Hang Snatch)', dbId: 'Hang_Snatch', descripcion: 'Se inicia con la barra por encima de las rodillas. Elimina el primer tirón desde el suelo, simplifica la trayectoria y permite enfocarse en el empuje de cadera y la velocidad de recepción.' },
        { nombre: 'Arranque de potencia (Power Snatch)', dbId: 'Power_Snatch', descripcion: 'Se recibe la barra bloqueando los brazos con flexión mínima de rodillas, sin romper el paralelo. Ideal para quienes todavía construyen la fuerza y flexibilidad para recibir el peso abajo.' },
      ],
      progresiones: [
        { nombre: 'Tirón de arranque (Snatch Pull)', dbId: 'Snatch_Pull', descripcion: 'Triple extensión del suelo hasta el pecho sin capturar la barra. Enseña a transmitir la fuerza máxima de las piernas y a mantener la barra pegada al torso.' },
        { nombre: 'Snatch Balance', dbId: 'Heaving_Snatch_Balance', descripcion: 'Desde la barra en trapecios, dip explosivo y empuje rápido debajo de la barra para recibirla en sentadilla de arranque profunda. La herramienta reina para ganar velocidad de caída y confianza en la recepción.' },
        { nombre: 'Sentadilla de arranque (Overhead Squat)', dbId: 'Overhead_Squat', descripcion: 'Sostener la barra sobre la cabeza con agarre ancho mientras se hace una sentadilla profunda. Desarrolla fuerza isométrica de hombros, estabilidad del core y la movilidad necesaria para el Snatch completo.' },
      ],
    } },

  { nombre: 'Cargada (Clean)', dbId: 'Clean', grupo: 'piernas',
    muscles: ['cuadriceps', 'isquiotibiales', 'gluteos', 'trapecio', 'lumbar', 'deltoides'], equipo: 'barbell', nivel: 'advanced',
    notas_tecnicas: 'Primera mitad del levantamiento olímpico en dos tiempos. Levantar la barra de forma explosiva desde el suelo y capturarla apoyada sobre los hombros (posición de rack), doblando las piernas para recibirla.',
    advertencias: 'La rotación de muñecas y el contacto en hombros requieren práctica previa con poco peso.',
    variantes: {
      regresiones: [
        { nombre: 'Cargada con mancuernas', dbId: 'Dumbbell_Clean', descripcion: 'Excelente opción para asimilar la rotación de muñecas y el contacto en hombros sin la rigidez de la barra.' },
        { nombre: 'Cargada de potencia colgada', dbId: 'Hang_Clean', descripcion: 'Salida desde los muslos con recepción en media sentadilla. Reduce la fatiga lumbar de jalar desde el suelo y quita la exigencia de la sentadilla profunda.' },
      ],
      progresiones: [
        { nombre: 'Tirón de cargada (Clean Pull)', dbId: 'Clean_Pull', descripcion: 'Desglose del movimiento desde el suelo hasta la cadera, para perfeccionar la postura y la fuerza de piernas.' },
        { nombre: 'Cargada con sentadilla profunda', dbId: 'Power_Clean', descripcion: 'La versión oficial de competencia. Exige meterse debajo de la barra a máxima velocidad y romper el paralelo en la sentadilla para capturar cargas máximas.' },
      ],
    } },

  { nombre: 'Envión (Jerk)', dbId: 'Split_Jerk', grupo: 'hombros',
    muscles: ['deltoides', 'triceps', 'cuadriceps', 'gluteos', 'trapecio'], equipo: 'barbell', nivel: 'advanced',
    notas_tecnicas: 'Segunda parte del levantamiento olímpico. Propulsar la barra de forma explosiva desde los hombros hasta bloquear los brazos por encima de la cabeza, usando la fuerza de las piernas para empujarse debajo del peso.',
    advertencias: 'El bloqueo de brazos sobre la cabeza exige movilidad de hombro. Cuidar el pinzamiento articular.',
    variantes: {
      regresiones: [
        { nombre: 'Push Press', dbId: 'Push_Press', descripcion: 'Se flexionan ligeramente las rodillas (dip) y se estiran con fuerza (drive) para empujar la barra sobre la cabeza sin mover los pies del piso.' },
        { nombre: 'Envión a una mano', dbId: 'One-Arm_Kettlebell_Jerk', descripcion: 'Al empujar con un brazo se estabiliza de forma independiente cada hombro, reduciendo el riesgo de pinzamientos articulares.' },
      ],
      progresiones: [
        { nombre: 'Envión de potencia (Push Jerk)', dbId: 'Power_Jerk', descripcion: 'El atleta empuja la barra y vuelve a flexionar las rodillas para recibirla en semi-sentadilla antes de ponerse de pie.' },
        { nombre: 'Envión en tijera (Split Jerk)', dbId: 'Split_Jerk', descripcion: 'El estándar olímpico. Al empujar la barra, el atleta separa los pies en tijera, uno adelante y otro atrás, logrando una postura muy estable que permite deslizarse debajo de pesos exigentes.' },
      ],
    } },

  { nombre: 'Cargada y envión (Clean & Jerk)', dbId: 'Clean_and_Jerk', grupo: 'piernas',
    muscles: ['cuadriceps', 'gluteos', 'isquiotibiales', 'deltoides', 'trapecio', 'triceps'], equipo: 'barbell', nivel: 'advanced',
    notas_tecnicas: 'El levantamiento olímpico completo en dos tiempos: cargada a hombros y envión sobre la cabeza.',
    advertencias: 'Movimiento avanzado. Dominar Clean y Jerk por separado antes de encadenarlos.' },

  // --- Funcional ---
  { nombre: 'Balanceo con kettlebell (Swing)', dbId: 'One-Arm_Kettlebell_Swings', grupo: 'piernas',
    muscles: ['isquiotibiales', 'gluteos', 'lumbar', 'core', 'deltoides'], equipo: 'kettlebells', nivel: 'intermediate' },
  { nombre: 'Thruster con kettlebell', dbId: 'Kettlebell_Thruster', grupo: 'hombros',
    muscles: ['deltoides', 'cuadriceps', 'gluteos', 'triceps', 'core'], equipo: 'kettlebells', nivel: 'intermediate' },
  { nombre: 'Salto al cajón', dbId: 'Front_Box_Jump', grupo: 'piernas',
    muscles: ['cuadriceps', 'isquiotibiales', 'gluteos', 'gemelos'], equipo: 'other', nivel: 'beginner' },
  { nombre: 'Muscle Up', dbId: 'Muscle_Up', grupo: 'espalda',
    muscles: ['dorsales', 'triceps', 'pectoral', 'deltoides', 'core'], equipo: 'body only', nivel: 'advanced' },
  { nombre: 'Turkish Get-Up', dbId: 'Kettlebell_Turkish_Get-Up_Squat_style', grupo: 'core',
    muscles: ['core', 'deltoides', 'gluteos', 'oblicuos', 'cuadriceps'], equipo: 'kettlebells', nivel: 'advanced' },
]

// Nota motivacional del documento del profe. Se muestra en la ficha de todo
// ejercicio que tenga regresiones cargadas.
export const NOTA_ESCALADO =
  'Si el movimiento de hoy supera tus límites técnicos actuales, elegí una de las regresiones sugeridas por tu entrenador. Con la carga correcta vas a mantener el ritmo cardíaco previsto y avanzar de forma segura.'

export const ETIQUETA_NIVEL = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  expert: 'Experto',
}

export const ETIQUETA_EQUIPO = {
  barbell: 'Barra',
  dumbbell: 'Mancuernas',
  kettlebells: 'Kettlebell',
  machine: 'Máquina',
  cable: 'Polea',
  'body only': 'Peso corporal',
  'e-z curl bar': 'Barra Z',
  bands: 'Bandas',
  'medicine ball': 'Balón medicinal',
  'exercise ball': 'Pelota',
  'foam roll': 'Rodillo',
  other: 'Otro',
}
