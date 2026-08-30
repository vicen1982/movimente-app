import { useEffect, useState } from 'react'
import { obtenerReferencia } from '../../lib/exerciseDb'
import { etiquetaMusculo, normalizarMusculos, MUSCULOS_POR_GRUPO } from '../../lib/musculos'
import MapaAnatomico from './MapaAnatomico'
import ImagenEjecucion from './ImagenEjecucion'
import { NOTA_ESCALADO } from '../../lib/catalogoEjercicios'
import { AlertTriangle, Info, ChevronDown, TrendingDown, TrendingUp, Lightbulb } from 'lucide-react'

// Une los músculos guardados en la ficha con los que aporta el catálogo.
// Prioridad: lo que cargó el entrenador > catálogo > grupo muscular de la app.
function resolverMusculos(ejercicio, referencia) {
  const propios = normalizarMusculos(ejercicio?.muscles)
  if (propios.length > 0) return propios
  if (referencia?.musculos?.length > 0) return referencia.musculos
  return MUSCULOS_POR_GRUPO[ejercicio?.grupo_muscular] || []
}

// Una regresion o progresion. Se despliega para mostrar el porque y la foto:
// colapsada por defecto porque un ejercicio puede tener hasta 3 de cada lado.
function Variante({ variante, tono }) {
  const [abierta, setAbierta] = useState(false)
  const [frames, setFrames] = useState(null)

  useEffect(() => {
    if (!abierta || frames) return
    let vigente = true
    obtenerReferencia(variante.nombre, variante.dbId)
      .then((ref) => vigente && setFrames(ref?.frames || []))
      .catch(() => vigente && setFrames([]))
    return () => {
      vigente = false
    }
  }, [abierta, frames, variante.nombre, variante.dbId])

  return (
    <div className={`rounded-xl border overflow-hidden ${tono.borde}`}>
      <button
        onClick={() => setAbierta((v) => !v)}
        className={`w-full flex items-center gap-2 px-3 py-2.5 text-left ${tono.fondo}`}
      >
        <span className="flex-1 text-sm font-medium">{variante.nombre}</span>
        <ChevronDown
          size={15}
          className={`flex-shrink-0 transition-transform ${abierta ? 'rotate-180' : ''}`}
        />
      </button>

      {abierta && (
        <div className="p-3 bg-surface border-t border-border">
          {frames === null ? (
            <div className="h-32 flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-border border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <ImagenEjecucion
              frames={frames}
              alt={variante.nombre}
              className="h-32 rounded-lg border border-border mb-2.5"
            />
          )}
          <p className="text-xs text-text-muted leading-relaxed">{variante.descripcion}</p>
        </div>
      )}
    </div>
  )
}

export default function FichaEjercicio({ ejercicio }) {
  const [referencia, setReferencia] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [verInstrucciones, setVerInstrucciones] = useState(false)

  useEffect(() => {
    let vigente = true
    setCargando(true)

    obtenerReferencia(ejercicio?.nombre, ejercicio?.db_id)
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
  }, [ejercicio?.nombre, ejercicio?.db_id])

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

      {/* Regresiones y progresiones */}
      {ejercicio?.variantes?.regresiones?.length > 0 && (
        <div>
          <p className="label-caps mb-2 flex items-center gap-1.5">
            <TrendingDown size={13} className="text-primary" />
            Regresiones — para dominar la base
          </p>
          <div className="space-y-2">
            {ejercicio.variantes.regresiones.map((v) => (
              <Variante
                key={v.nombre}
                variante={v}
                tono={{ borde: 'border-primary/25', fondo: 'bg-primary-light/50 text-primary-dark' }}
              />
            ))}
          </div>
        </div>
      )}

      {ejercicio?.variantes?.progresiones?.length > 0 && (
        <div>
          <p className="label-caps mb-2 flex items-center gap-1.5">
            <TrendingUp size={13} className="text-accent" />
            Progresiones — para pulir técnica y fuerza
          </p>
          <div className="space-y-2">
            {ejercicio.variantes.progresiones.map((v) => (
              <Variante
                key={v.nombre}
                variante={v}
                tono={{ borde: 'border-accent/25', fondo: 'bg-accent-light text-accent' }}
              />
            ))}
          </div>
        </div>
      )}

      {ejercicio?.variantes?.regresiones?.length > 0 && (
        <div className="card bg-bg flex gap-2.5">
          <Lightbulb size={16} className="text-accent flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium mb-0.5">Escalá el movimiento, no la intensidad</p>
            <p className="text-xs text-text-muted leading-relaxed">{NOTA_ESCALADO}</p>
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
