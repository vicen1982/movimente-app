// Cómo se muestra un socio cuando no hay foto: iniciales sobre un color fijo.

const COLORES_AVATAR = [
  'bg-pecho',
  'bg-espalda',
  'bg-piernas',
  'bg-hombros',
  'bg-brazos',
  'bg-core',
  'bg-cardio',
]

// El color sale del id, así cada socio queda siempre del mismo color.
export function obtenerColorAvatar(id = '') {
  const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return COLORES_AVATAR[hash % COLORES_AVATAR.length]
}

export function obtenerIniciales(nombre, apellido) {
  return `${nombre?.[0] || ''}${apellido?.[0] || ''}`.toUpperCase()
}
