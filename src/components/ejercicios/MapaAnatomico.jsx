import { useId } from 'react'
import { Heart, Shield } from 'lucide-react'

// Geometría del cuerpo. Se dibuja MEDIA figura sobre x [40..100] con la línea
// media en x=100, y se espeja con translate(200,0) scale(-1,1). Así la simetría
// queda garantizada: un solo path por músculo, imposible que los lados difieran.
const VIEWBOX = 200

const SILUETA_TORSO =
  'M 100 50 L 92 52 C 86 58, 78 66, 72 75 C 70 89, 72 105, 74 119 ' +
  'C 76 133, 75 151, 74 167 C 73 183, 71 195, 69 207 ' +
  'C 67 216, 66 226, 67 240 C 68 260, 70 283, 72 301 ' +
  'C 73 311, 74 316, 76 323 C 75 337, 74 353, 75 367 ' +
  'C 75 377, 74 382, 77 387 L 96 388 L 98 379 ' +
  'C 97 359, 96 339, 97 320 C 98 307, 98 300, 98 293 ' +
  'C 98 270, 98 244, 98 231 L 100 226 Z'

const SILUETA_BRAZO =
  'M 71 76 C 61 78, 54 86, 52 99 C 50 113, 49 131, 48 149 ' +
  'C 47 167, 46 183, 47 197 C 48 209, 52 217, 57 217 ' +
  'C 62 216, 65 208, 66 197 C 68 181, 69 163, 70 147 ' +
  'C 71 129, 72 109, 74 93 C 75 85, 74 79, 71 76 Z'

// path: forma del músculo (media figura). box: recorte para el zoom en miniaturas.
const FRENTE = {
  trapecio: {
    path: 'M 93 54 C 86 58, 78 68, 72 78 C 80 81, 90 78, 95 70 Z',
    box: [60, 45, 140, 95],
  },
  deltoides: {
    path:
      'M 73 77 C 62 76, 55 84, 52 96 C 49 108, 50 120, 56 128 ' +
      'C 62 122, 66 110, 69 98 C 71 89, 73 82, 73 77 Z',
    box: [44, 68, 156, 134],
  },
  pectoral: {
    path:
      'M 99 80 C 88 80, 76 84, 69 92 C 65 97, 66 105, 71 111 ' +
      'C 79 119, 90 124, 99 124 Z',
    box: [60, 70, 140, 134],
  },
  biceps: {
    path:
      'M 58 100 C 53 108, 51 122, 54 138 C 57 147, 65 146, 67 137 ' +
      'C 68 123, 66 108, 63 100 Z',
    box: [40, 92, 160, 154],
  },
  antebrazos: {
    path:
      'M 56 150 C 50 160, 48 176, 51 192 C 53 201, 61 200, 63 191 ' +
      'C 65 176, 63 160, 61 150 Z',
    box: [38, 142, 162, 208],
  },
  core: {
    path: 'M 100 130 L 87 133 C 84 148, 84 178, 87 196 L 100 199 Z',
    box: [72, 122, 128, 206],
  },
  oblicuos: {
    path:
      'M 86 132 C 79 138, 75 152, 74 168 C 73 183, 76 195, 82 201 ' +
      'C 86 196, 88 180, 88 160 C 88 146, 87 137, 86 132 Z',
    box: [64, 124, 136, 208],
  },
  abductores: {
    path:
      'M 77 210 C 69 214, 64 226, 64 240 C 64 251, 68 257, 73 255 ' +
      'C 76 244, 78 226, 79 214 Z',
    box: [52, 200, 148, 266],
  },
  aductores: {
    path: 'M 100 228 C 95 232, 91 248, 90 264 C 89 278, 92 288, 97 292 L 100 290 Z',
    box: [78, 218, 122, 300],
  },
  cuadriceps: {
    path:
      'M 98 226 C 87 223, 77 230, 73 246 C 70 264, 72 286, 78 300 ' +
      'C 84 308, 93 305, 96 296 C 99 278, 100 246, 98 226 Z',
    box: [62, 216, 138, 314],
  },
  gemelos: {
    path:
      'M 92 320 C 84 322, 78 332, 77 346 C 76 358, 80 368, 86 370 ' +
      'C 91 366, 93 344, 92 320 Z',
    box: [66, 312, 134, 378],
  },
}

const ESPALDA = {
  trapecio: {
    path:
      'M 100 51 C 92 55, 81 65, 72 79 C 78 88, 86 102, 93 122 ' +
      'C 97 134, 99 144, 100 150 Z',
    box: [60, 44, 140, 158],
  },
  deltoides: {
    path:
      'M 73 77 C 62 76, 55 84, 52 96 C 49 108, 50 120, 56 128 ' +
      'C 62 122, 66 110, 69 98 C 71 89, 73 82, 73 77 Z',
    box: [44, 68, 156, 134],
  },
  romboides: {
    path: 'M 100 91 C 93 95, 87 103, 84 114 C 89 122, 95 127, 100 129 Z',
    box: [72, 82, 128, 138],
  },
  dorsales: {
    path:
      'M 70 101 C 62 113, 60 133, 64 153 C 70 173, 84 187, 98 191 ' +
      'C 100 181, 99 161, 95 143 C 89 123, 79 107, 70 101 Z',
    box: [52, 92, 148, 200],
  },
  triceps: {
    path:
      'M 64 98 C 56 104, 52 120, 54 138 C 57 148, 65 149, 67 140 ' +
      'C 69 124, 68 108, 64 98 Z',
    box: [40, 90, 160, 156],
  },
  antebrazos: {
    path:
      'M 56 150 C 50 160, 48 176, 51 192 C 53 201, 61 200, 63 191 ' +
      'C 65 176, 63 160, 61 150 Z',
    box: [38, 142, 162, 208],
  },
  lumbar: {
    path: 'M 100 157 C 95 160, 90 172, 89 184 C 89 194, 93 202, 100 204 Z',
    box: [76, 148, 124, 212],
  },
  gluteos: {
    path:
      'M 100 198 C 88 196, 76 204, 71 218 C 67 232, 71 246, 80 253 ' +
      'C 90 258, 98 251, 100 240 Z',
    box: [58, 188, 142, 264],
  },
  isquiotibiales: {
    path:
      'M 98 256 C 88 254, 78 260, 75 274 C 72 288, 75 302, 81 308 ' +
      'C 89 312, 95 305, 97 295 C 99 281, 99 266, 98 256 Z',
    box: [62, 246, 138, 318],
  },
  gemelos: {
    path:
      'M 95 316 C 86 316, 78 324, 76 338 C 75 350, 80 360, 86 362 ' +
      'C 92 360, 95 346, 95 316 Z',
    box: [66, 308, 134, 370],
  },
  soleo: {
    path:
      'M 92 352 C 84 354, 79 360, 78 369 C 78 377, 82 381, 87 380 ' +
      'C 90 376, 92 362, 92 352 Z',
    box: [70, 344, 130, 388],
  },
}

// Músculos profundos o sistémicos: no tienen representación en superficie.
// Mostrar un ícono es más honesto que pintar una zona que no corresponde.
const SIN_SUPERFICIE = {
  psoas: { icono: Shield, texto: 'Flexor profundo de cadera' },
  transverso: { icono: Shield, texto: 'Faja abdominal profunda' },
  cardio: { icono: Heart, texto: 'Trabajo cardiovascular' },
}

// El musculo principal (primero de la lista) manda sobre el conteo: de nada
// sirve mostrar la espalda en una sentadilla si el cuadriceps, que es lo que
// mas trabaja, queda del otro lado y no se ve.
function elegirVista(musculos) {
  const principal = musculos[0]
  const puntaje = (mapa) =>
    musculos.filter((m) => mapa[m]).length + (principal && mapa[principal] ? 100 : 0)

  return puntaje(ESPALDA) > puntaje(FRENTE) ? 'espalda' : 'frente'
}

// Une los boxes de los músculos activos para recortar el viewBox en miniaturas
function calcularRecorte(musculos, mapa) {
  const boxes = musculos.map((m) => mapa[m]?.box).filter(Boolean)
  if (boxes.length === 0) return null

  const x1 = Math.min(...boxes.map((b) => b[0]))
  const y1 = Math.min(...boxes.map((b) => b[1]))
  const x2 = Math.max(...boxes.map((b) => b[2]))
  const y2 = Math.max(...boxes.map((b) => b[3]))

  // Cuadrar el recorte para que no se deforme dentro de un contenedor cuadrado
  const lado = Math.max(x2 - x1, y2 - y1)
  const cx = (x1 + x2) / 2
  const cy = (y1 + y2) / 2
  return `${cx - lado / 2} ${cy - lado / 2} ${lado} ${lado}`
}

export default function MapaAnatomico({
  musculos = [],
  vista,
  zoom = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '')
  const activos = musculos.filter((m) => FRENTE[m] || ESPALDA[m])
  const profundos = musculos.filter((m) => SIN_SUPERFICIE[m])

  // Solo músculos profundos: no hay nada que pintar sobre la silueta
  if (activos.length === 0 && profundos.length > 0) {
    const { icono: Icono, texto } = SIN_SUPERFICIE[profundos[0]]
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-bg border border-border rounded-xl text-text-muted p-2 ${className}`}
      >
        <Icono size={zoom ? 18 : 30} className="text-primary" />
        {!zoom && <p className="text-[10px] text-center leading-tight">{texto}</p>}
      </div>
    )
  }

  const vistaFinal = vista || elegirVista(activos)
  const mapa = vistaFinal === 'espalda' ? ESPALDA : FRENTE
  const recorte = zoom ? calcularRecorte(activos, mapa) : null

  const mitad = (
    <>
      <path d={SILUETA_TORSO} fill="#E8E8E2" />
      <path d={SILUETA_BRAZO} fill="#E8E8E2" />
      {Object.entries(mapa).map(([id, { path }]) => {
        const activo = activos.includes(id)
        return (
          <path
            key={id}
            d={path}
            fill={activo ? `url(#grad-${uid})` : '#CFCFC8'}
            filter={activo ? `url(#glow-${uid})` : undefined}
          />
        )
      })}
    </>
  )

  return (
    <svg
      viewBox={recorte || `0 0 ${VIEWBOX} 400`}
      className={className}
      role="img"
      aria-label={`Músculos trabajados, vista ${vistaFinal}`}
    >
      <defs>
        <linearGradient id={`grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E85A0C" />
          <stop offset="100%" stopColor="#B8430A" />
        </linearGradient>
        <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="borroso" />
          <feMerge>
            <feMergeNode in="borroso" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <g id={`mitad-${uid}`}>{mitad}</g>
      </defs>

      {/* Cabeza y cuello van centrados sobre la línea media: no se espejan */}
      <ellipse cx="100" cy="32" rx="17" ry="21" fill="#E8E8E2" />
      <path d="M 92 50 L 92 66 L 108 66 L 108 50 Z" fill="#E8E8E2" />

      <use href={`#mitad-${uid}`} />
      <use href={`#mitad-${uid}`} transform={`translate(${VIEWBOX},0) scale(-1,1)`} />
    </svg>
  )
}
