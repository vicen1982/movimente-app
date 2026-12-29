import { UserMinus, CheckCircle2 } from 'lucide-react'
import { textoDiasDesde } from '../../lib/constancia'
import { obtenerIniciales } from '../../lib/perfil'

// Un socio que falta dos semanas rara vez vuelve solo, así que esto es lo
// primero que el profe tiene que ver al abrir la app.
export default function SociosAusentes({ ausentes, onVerSocio }) {
  if (ausentes.length === 0) {
    return (
      <div className="card flex items-center gap-3">
        <div className="w-10 h-10 bg-piernas rounded-lg flex items-center justify-center flex-shrink-0">
          <CheckCircle2 size={18} className="text-text" />
        </div>
        <p className="text-sm text-text-muted">
          Todos tus socios entrenaron esta semana. No hay nadie para ir a buscar.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {ausentes.map((socio) => (
        <button
          key={socio.id}
          onClick={() => onVerSocio(socio)}
          className="card flex items-center gap-3 w-full text-left hover:border-primary transition-colors"
        >
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${socio.estado.color}`}
          >
            <span className="font-bold text-xs text-text">
              {obtenerIniciales(socio.nombre, socio.apellido)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">
              {socio.nombre} {socio.apellido}
            </p>
            <p className="text-xs text-text-muted">{socio.estado.etiqueta}</p>
          </div>
          <span className="text-xs text-text-muted flex-shrink-0">
            {socio.dias === null ? '—' : textoDiasDesde(socio.dias)}
          </span>
        </button>
      ))}

      <div className="flex items-start gap-2 px-1 pt-1">
        <UserMinus size={14} className="text-text-muted flex-shrink-0 mt-0.5" />
        <p className="text-xs text-text-muted">
          Un mensaje a tiempo a estos socios vale más que cualquier rutina nueva.
        </p>
      </div>
    </div>
  )
}
