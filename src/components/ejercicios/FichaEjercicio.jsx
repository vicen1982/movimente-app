import { useEffect, useState } from 'react'
import { obtenerReferencia } from '../../lib/exerciseDb'
import { etiquetaMusculo, normalizarMusculos, MUSCULOS_POR_GRUPO } from '../../lib/musculos'
import MapaAnatomico from './MapaAnatomico'
import ImagenEjecucion from './ImagenEjecucion'
import { AlertTriangle, Info, ChevronDown } from 'lucide-react'

// Une los músculos guardados en la ficha con los que aporta el catálogo.
// Prioridad: lo que cargó el entrenador > catálogo > grupo muscular de la app.
function resolverMusculos(ejercicio, referencia) {
  const propios = normalizarMusculos(ejercicio?.muscles)
  if (propios.length > 0) return propios
  if (referencia?.musculos?.length > 0) return referencia.musculos
  return MUSCULOS_POR_GRUPO[ejercicio?.grupo_muscular] || []
}

export default function FichaEjercicio({ ejercicio }) {
  const [referencia, setReferencia] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [verInstrucciones, setVerInstrucciones] = useState(false)

  useEffect(() => {
    let vigente = true
    setCargando(true)

    obtenerReferencia(ejercicio?.nombre)
      .then((ref) => {
        if (vigente) setReferencia(ref)
      })
      .catch(() => {
        if (vigente) setReferencia(null)
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => {
      vigente = false
    }
  }, [ejercicio?.nombre])

  const musculos = resolverMusculos(ejercicio, referencia)
  const principales = normalizarMusculos(ejercicio?.muscles).length
    ? normalizarMusculos(ejercicio.muscles)
    : referencia?.musculosPrincipales || musculos

  return (
    <div className="space-y-4">
      {/* Mapa muscular + foto de ejecución, lado a lado */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-bg border border-border rounded-xl p-2">
          <p className="label-caps text-[10px] mb-1 text-center">Músculos</p>
          <MapaAnatomico musculos={musculos} className="w-full h-40" />
        </div>

        <div>
          <p className="label-caps text-[10px] mb-1 text-center">Ejecución</p>
          {cargando ? (
            <div className="h-40 bg-bg border border-border rounded-xl flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-border border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <ImagenEjecucion
              frames={referencia?.frames}
              alt={ejercicio?.nombre}
              className="h-40 rounded-xl border border-border"
            />
          )}
        </div>
      </div>

      {/* Músculos trabajados como chips */}
      {musculos.length > 0 && (
        <div>
          <p className="label-caps mb-2">Músculos trabajados</p>
          <div className="flex flex-wrap gap-1.5">
            {musculos.map((m) => {
              const esPrincipal = principales.includes(m)
              return (
                <span
                  key={m}
                  className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${
                    esPrincipal
                      ? 'bg-primary text-white'
                      : 'bg-primary-light text-primary-dark'
                  }`}
                >
                  {etiquetaMusculo(m)}
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Parámetros por defecto del ejercicio */}
      {(ejercicio?.series_default || ejercicio?.reps_default || ejercicio?.tempo) && (
        <div className="card bg-bg">
          <div className="flex justify-around text-center">
            {ejercicio.series_default && (
              <div>
                <p className="text-lg font-bold">{ejercicio.series_default}</p>
                <p className="text-[10px] label-caps">series</p>
              </div>
            )}
            {ejercicio.reps_default && (
              <div>
                <p className="text-lg font-bold">{ejercicio.reps_default}</p>
                <p className="text-[10px] label-caps">reps</p>
              </div>
            )}
            {ejercicio.tempo && (
              <div>
                <p className="text-lg font-bold">{ejercicio.tempo}</p>
                <p className="text-[10px] label-caps">tempo</p>
              </div>
            )}
            {ejercicio.descanso_default && (
              <div>
                <p className="text-lg font-bold">{ejercicio.descanso_default}s</p>
                <p className="text-[10px] label-caps">descanso</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Notas técnicas del entrenador */}
      {ejercicio?.notas_tecnicas && (
        <div className="card bg-primary-light/40 border-primary/20 flex gap-2.5">
          <Info size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-primary-dark mb-0.5">Técnica</p>
            <p className="text-sm text-text">{ejercicio.notas_tecnicas}</p>
          </div>
        </div>
      )}

      {/* Advertencias */}
      {ejercicio?.advertencias && (
        <div className="card bg-red-50 border-red-200 flex gap-2.5">
          <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-red-900 mb-0.5">Cuidado</p>
            <p className="text-sm text-red-800">{ejercicio.advertencias}</p>
          </div>
        </div>
      )}

      {/* Instrucciones del catálogo — en inglés, se aclara para no confundir */}
      {referencia?.instrucciones?.length > 0 && (
        <div>
          <button
            onClick={() => setVerInstrucciones((v) => !v)}
            className="flex items-center justify-between w-full text-left label-caps py-1"
          >
            <span>Instrucciones de referencia (en inglés)</span>
            <ChevronDown
              size={16}
              className={`transition-transform ${verInstrucciones ? 'rotate-180' : ''}`}
            />
          </button>
          {verInstrucciones && (
            <ol className="mt-2 space-y-1.5 list-decimal list-inside">
              {referencia.instrucciones.map((paso, i) => (
                <li key={i} className="text-xs text-text-muted leading-relaxed">
                  {paso}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  )
}
