import { Check, Flame } from 'lucide-react'
import { DIAS, diaDeHoy } from '../../lib/semana'

// Tira de la semana del socio: en cada día se ve si le toca entrenar y si ya
// lo hizo. Cuando hay cronograma armado también sirve para elegir qué día mirar.
export default function Constancia({
  resumen,
  porDia,
  hayCronograma,
  diaSeleccionado,
  onElegirDia,
}) {
  const hoy = diaDeHoy()
  const { diasEntrenados, estaSemana, objetivo, racha } = resumen

  const resumenTexto = () => {
    if (objetivo > 0) {
      if (estaSemana >= objetivo) {
        return objetivo === 1
          ? '¡Semana completa! Entrenaste el día que te tocaba.'
          : `¡Semana completa! Entrenaste los ${objetivo} días que te tocaban.`
      }
      if (estaSemana === 0) {
        return objetivo === 1
          ? 'Todavía no entrenaste esta semana. Te toca 1 día.'
          : `Todavía no entrenaste esta semana. Te tocan ${objetivo} días.`
      }
      return `Entrenaste ${estaSemana} de los ${objetivo} días de esta semana.`
    }
    if (estaSemana === 0) return 'Todavía no entrenaste esta semana.'
    return `${estaSemana} entrenamiento${estaSemana !== 1 ? 's' : ''} esta semana.`
  }

  return (
    <div className="mb-4">
      <div className="flex items-end justify-between mb-2">
        <p className="label-caps">Tu semana</p>
        {racha >= 2 && (
          <span className="flex items-center gap-1 text-xs font-medium text-accent">
            <Flame size={13} />
            {racha} semanas seguidas
          </span>
        )}
      </div>

      <div className="flex gap-1.5">
        {DIAS.map((d) => {
          const entrenado = diasEntrenados.has(d.n)
          const entrena = hayCronograma && porDia[d.n].length > 0
          const activo = hayCronograma && d.n === diaSeleccionado

          const fondo = entrenado
            ? 'bg-primary border-primary text-white'
            : entrena
              ? 'bg-primary-light/60 border-primary/25 text-primary-dark'
              : 'bg-surface border-border text-text-muted'

          const contenido = (
            <>
              <span className="text-[10px] font-medium">{d.corto}</span>
              {entrenado ? (
                <Check size={12} strokeWidth={3} />
              ) : (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${entrena ? 'bg-primary' : 'bg-border'}`}
                />
              )}
              {/* Los días que no son hoy igual reservan el alto, pero con
                  'invisible' no los lee un lector de pantalla. */}
              <span
                className={`text-[8px] uppercase tracking-wide ${
                  d.n === hoy ? (entrenado ? 'text-white/80' : 'text-primary') : 'invisible'
                }`}
              >
                hoy
              </span>
            </>
          )

          const clases = `flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border transition-colors ${fondo} ${
            activo ? 'ring-2 ring-secondary ring-offset-1 ring-offset-bg' : ''
          }`

          // Sin cronograma no hay días que elegir: la tira es solo informativa.
          return hayCronograma ? (
            <button key={d.n} onClick={() => onElegirDia(d.n)} className={clases}>
              {contenido}
            </button>
          ) : (
            <div key={d.n} className={clases}>
              {contenido}
            </div>
          )
        })}
      </div>

      <p className="text-xs text-text-muted mt-2">{resumenTexto()}</p>
    </div>
  )
}
