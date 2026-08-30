import { useEffect, useState } from 'react'
import { useParams, useNavigate, useOutletContext } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { DIAS, diaDeHoy, agruparPorDia, nombreDia } from '../../lib/semana'
import {
  ArrowLeft, Plus, X, Check, Moon, CalendarDays, Copy, Trash2,
} from 'lucide-react'

const OBJETIVO_COLORES = {
  fuerza: 'bg-pecho',
  hipertrofia: 'bg-brazos',
  resistencia: 'bg-piernas',
  funcional: 'bg-hombros',
  otro: 'bg-border',
}

// Modal para elegir qué rutinas se hacen un día puntual
function ElegirRutinasModal({ dia, rutinas, yaEnElDia, onClose, onGuardar, guardando }) {
  const [elegidas, setElegidas] = useState(new Set(yaEnElDia.map((a) => a.rutina_id)))

  const alternar = (id) => {
    setElegidas((prev) => {
      const s = new Set(prev)
      if (s.has(id)) s.delete(id)
      else s.add(id)
      return s
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4">
      <div className="bg-surface rounded-2xl w-full max-w-md max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface flex justify-between items-center p-4 border-b border-border">
          <div>
            <p className="label-caps">Entrenamiento del</p>
            <h2 className="font-serif font-bold text-lg">{nombreDia(dia)}</h2>
          </div>
          <button onClick={onClose} className="text-text-muted hover:text-text">
            <X size={22} />
          </button>
        </div>

        <div className="p-4">
          {rutinas.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-8">
              Todavía no creaste ninguna rutina.
            </p>
          ) : (
            <div className="space-y-2">
              {rutinas.map((r) => {
                const elegida = elegidas.has(r.id)
                return (
                  <button
                    key={r.id}
                    onClick={() => alternar(r.id)}
                    className={`card w-full flex items-center gap-3 text-left transition-colors ${
                      elegida ? 'border-primary bg-primary-light/30' : 'hover:border-primary'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{r.nombre}</p>
                      {r.objetivo && (
                        <span className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${OBJETIVO_COLORES[r.objetivo]}`}>
                          {r.objetivo}
                        </span>
                      )}
                    </div>
                    <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                      elegida ? 'bg-primary border-primary' : 'border-border'
                    }`}>
                      {elegida && <Check size={14} className="text-white" />}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <button onClick={onClose} className="btn-ghost flex-1" disabled={guardando}>
              Cancelar
            </button>
            <button
              onClick={() => onGuardar(elegidas)}
              className="btn-primary flex-1"
              disabled={guardando}
            >
              {guardando ? 'Guardando...' : 'Guardar'}
            </button>
          </div>

          {elegidas.size === 0 && (
            <p className="text-xs text-text-muted text-center mt-3">
              Sin rutinas, el {nombreDia(dia).toLowerCase()} queda como día de descanso.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function PlanSemanal() {
  const { socioId } = useParams()
  const navigate = useNavigate()
  const { profile } = useOutletContext()

  const [socio, setSocio] = useState(null)
  const [rutinas, setRutinas] = useState([])
  const [asignaciones, setAsignaciones] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [diaEditando, setDiaEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [copiandoDe, setCopiandoDe] = useState(null)

  const hoy = diaDeHoy()

  useEffect(() => {
    cargarDatos()
  }, [socioId])

  const cargarDatos = async () => {
    try {
      const [perfilRes, rutinasRes, asignRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', socioId).single(),
        supabase.from('rutinas').select('*').order('nombre', { ascending: true }),
        supabase
          .from('asignaciones')
          .select('*, rutina:rutinas(*)')
          .eq('socio_id', socioId)
          .eq('activa', true),
      ])

      if (perfilRes.error) throw perfilRes.error
      if (rutinasRes.error) throw rutinasRes.error
      if (asignRes.error) throw asignRes.error

      setSocio(perfilRes.data)
      setRutinas(rutinasRes.data || [])
      setAsignaciones(asignRes.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const guardarDia = async (dia, idsElegidas) => {
    setGuardando(true)
    setError('')
    try {
      const { porDia } = agruparPorDia(asignaciones)
      const actuales = porDia[dia] || []
      const idsActuales = new Set(actuales.map((a) => a.rutina_id))

      const paraQuitar = actuales.filter((a) => !idsElegidas.has(a.rutina_id))
      const paraAgregar = [...idsElegidas].filter((id) => !idsActuales.has(id))

      if (paraQuitar.length > 0) {
        const { error: err } = await supabase
          .from('asignaciones')
          .update({ activa: false })
          .in('id', paraQuitar.map((a) => a.id))
        if (err) throw err
      }

      if (paraAgregar.length > 0) {
        const { error: err } = await supabase.from('asignaciones').insert(
          paraAgregar.map((rutinaId) => ({
            rutina_id: rutinaId,
            socio_id: socioId,
            asignada_por: profile.id,
            dia_semana: dia,
            activa: true,
          }))
        )
        if (err) throw err
      }

      setDiaEditando(null)
      await cargarDatos()
    } catch (err) {
      setError(err.message)
    } finally {
      setGuardando(false)
    }
  }

  // Copia las rutinas de un día a otro, para armar la semana más rápido
  const copiarDia = async (origen, destino) => {
    setGuardando(true)
    setError('')
    try {
      const { porDia } = agruparPorDia(asignaciones)
      const deOrigen = porDia[origen] || []
      const enDestino = new Set((porDia[destino] || []).map((a) => a.rutina_id))
      const nuevas = deOrigen.filter((a) => !enDestino.has(a.rutina_id))

      if (nuevas.length > 0) {
        const { error: err } = await supabase.from('asignaciones').insert(
          nuevas.map((a) => ({
            rutina_id: a.rutina_id,
            socio_id: socioId,
            asignada_por: profile.id,
            dia_semana: destino,
            activa: true,
          }))
        )
        if (err) throw err
      }

      setCopiandoDe(null)
      await cargarDatos()
    } catch (err) {
      setError(err.message)
    } finally {
      setGuardando(false)
    }
  }

  const vaciarDia = async (dia) => {
    const { porDia } = agruparPorDia(asignaciones)
    const actuales = porDia[dia] || []
    if (actuales.length === 0) return

    setGuardando(true)
    try {
      const { error: err } = await supabase
        .from('asignaciones')
        .update({ activa: false })
        .in('id', actuales.map((a) => a.id))
      if (err) throw err
      await cargarDatos()
    } catch (err) {
      setError(err.message)
    } finally {
      setGuardando(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-center text-text-muted py-12">Cargando cronograma...</p>
      </div>
    )
  }

  const { porDia, sinDia } = agruparPorDia(asignaciones)
  const diasConEntrenamiento = DIAS.filter((d) => porDia[d.n].length > 0).length

  return (
    <div className="p-6">
      <button
        onClick={() => navigate('/socios')}
        className="flex items-center gap-1 text-sm text-text-muted hover:text-text mb-4"
      >
        <ArrowLeft size={16} />
        Volver a socios
      </button>

      <div className="mb-5">
        <p className="text-sm text-text-muted">Cronograma de</p>
        <h1 className="text-2xl font-serif font-bold mt-1">
          {socio?.nombre} {socio?.apellido}
        </h1>
        <p className="text-sm text-text-muted mt-2">
          {diasConEntrenamiento === 0
            ? 'Todavía no armaste la semana. Tocá un día para asignarle rutina.'
            : `${diasConEntrenamiento} ${diasConEntrenamiento === 1 ? 'día' : 'días'} de entrenamiento por semana.`}
        </p>
      </div>

      {error && (
        <div className="card bg-red-50 border-red-200 text-red-700 text-sm mb-4">
          Error: {error}
        </div>
      )}

      {copiandoDe && (
        <div className="card bg-accent-light border-accent/30 mb-4">
          <p className="text-sm font-medium text-accent mb-1">
            Copiando el {nombreDia(copiandoDe).toLowerCase()}
          </p>
          <p className="text-xs text-text-muted mb-3">
            Elegí a qué día querés copiarle las rutinas.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DIAS.filter((d) => d.n !== copiandoDe).map((d) => (
              <button
                key={d.n}
                onClick={() => copiarDia(copiandoDe, d.n)}
                disabled={guardando}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surface border border-border hover:border-accent hover:text-accent transition-colors"
              >
                {d.corto}
              </button>
            ))}
            <button
              onClick={() => setCopiandoDe(null)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-text-muted"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {DIAS.map((d) => {
          const delDia = porDia[d.n]
          const esHoy = d.n === hoy

          return (
            <div
              key={d.n}
              className={`card ${esHoy ? 'border-primary border-2' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold">{d.largo}</span>
                  {esHoy && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary text-white font-medium">
                      hoy
                    </span>
                  )}
                </div>
                <div className="flex gap-1">
                  {delDia.length > 0 && (
                    <>
                      <button
                        onClick={() => setCopiandoDe(d.n)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-accent hover:bg-accent-light transition-colors"
                        title="Copiar a otro día"
                      >
                        <Copy size={15} />
                      </button>
                      <button
                        onClick={() => vaciarDia(d.n)}
                        disabled={guardando}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Marcar como descanso"
                      >
                        <Trash2 size={15} />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setDiaEditando(d.n)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary-light text-primary hover:bg-primary hover:text-white transition-colors"
                    title="Elegir rutinas"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {delDia.length === 0 ? (
                <button
                  onClick={() => setDiaEditando(d.n)}
                  className="w-full flex items-center gap-2 text-sm text-text-muted py-1"
                >
                  <Moon size={15} className="flex-shrink-0" />
                  Descanso
                </button>
              ) : (
                <div className="space-y-1.5">
                  {delDia.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => navigate(`/rutinas/${a.rutina_id}`)}
                      className="w-full flex items-center gap-2 bg-bg border border-border rounded-lg px-3 py-2 text-left hover:border-primary transition-colors"
                    >
                      <span className="flex-1 text-sm font-medium truncate">
                        {a.rutina?.nombre}
                      </span>
                      {a.rutina?.objetivo && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize flex-shrink-0 ${OBJETIVO_COLORES[a.rutina.objetivo]}`}>
                          {a.rutina.objetivo}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {sinDia.length > 0 && (
        <div className="mt-6">
          <p className="label-caps mb-2">Sin día fijo</p>
          <p className="text-xs text-text-muted mb-2">
            Estas rutinas están asignadas pero sin día. El socio las ve siempre disponibles.
          </p>
          <div className="space-y-1.5">
            {sinDia.map((a) => (
              <div key={a.id} className="card flex items-center gap-2 py-2.5">
                <CalendarDays size={15} className="text-text-muted flex-shrink-0" />
                <span className="flex-1 text-sm truncate">{a.rutina?.nombre}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {diaEditando && (
        <ElegirRutinasModal
          dia={diaEditando}
          rutinas={rutinas}
          yaEnElDia={porDia[diaEditando] || []}
          guardando={guardando}
          onClose={() => setDiaEditando(null)}
          onGuardar={(ids) => guardarDia(diaEditando, ids)}
        />
      )}
    </div>
  )
}
