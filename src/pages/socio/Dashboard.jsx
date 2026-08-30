import { useEffect, useState } from 'react'
import { useOutletContext, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Dumbbell, ClipboardList, Play, StickyNote, Eye, Moon } from 'lucide-react'
import FichaEjercicioModal from '../../components/ejercicios/FichaEjercicioModal'
import MapaAnatomico from '../../components/ejercicios/MapaAnatomico'
import { normalizarMusculos, MUSCULOS_POR_GRUPO } from '../../lib/musculos'
import { DIAS, diaDeHoy, agruparPorDia, nombreDia } from '../../lib/semana'

const COLORES_GRUPO = {
  pecho: 'bg-pecho',
  espalda: 'bg-espalda',
  piernas: 'bg-piernas',
  hombros: 'bg-hombros',
  brazos: 'bg-brazos',
  core: 'bg-core',
  cardio: 'bg-cardio',
  otro: 'bg-border',
}

const OBJETIVO_COLORES = {
  fuerza: 'bg-pecho',
  hipertrofia: 'bg-brazos',
  resistencia: 'bg-piernas',
  funcional: 'bg-hombros',
  otro: 'bg-border',
}

export default function DashboardSocio() {
  const { profile } = useOutletContext()
  const navigate = useNavigate()
  const [asignaciones, setAsignaciones] = useState([])
  const [rutinaSeleccionada, setRutinaSeleccionada] = useState(null)
  const [ejercicios, setEjercicios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ejercicioViendo, setEjercicioViendo] = useState(null)
  const [diaSeleccionado, setDiaSeleccionado] = useState(diaDeHoy())

  useEffect(() => {
    if (profile?.id) cargarMisRutinas()
  }, [profile?.id])

  useEffect(() => {
    if (rutinaSeleccionada?.rutina_id) cargarEjercicios(rutinaSeleccionada.rutina_id)
    else setEjercicios([])
  }, [rutinaSeleccionada?.rutina_id])

  const cargarMisRutinas = async () => {
    try {
      const { data, error } = await supabase
        .from('asignaciones')
        .select(`
          *,
          rutina:rutinas(*)
        `)
        .eq('socio_id', profile.id)
        .eq('activa', true)
        .order('fecha_asignacion', { ascending: false })

      if (error) throw error

      const lista = data || []
      setAsignaciones(lista)

      // Arranca en lo de hoy; si hoy es descanso, cae en las rutinas sin dia fijo
      const hoy = diaDeHoy()
      const deHoy = lista.filter((a) => a.dia_semana === hoy)
      const sinDiaFijo = lista.filter((a) => !a.dia_semana)
      setRutinaSeleccionada(deHoy[0] || sinDiaFijo[0] || null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const cargarEjercicios = async (rutinaId) => {
    const { data } = await supabase
      .from('rutina_ejercicios')
      .select(`
        *,
        ejercicio:ejercicios(*)
      `)
      .eq('rutina_id', rutinaId)
      .order('orden', { ascending: true })

    setEjercicios(data || [])
  }

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-center text-text-muted py-12">Cargando tu rutina...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="card bg-red-50 border-red-200 text-red-700 text-sm">
          Error: {error}
        </div>
      </div>
    )
  }

  // Estado vacío: socio sin rutinas asignadas
  if (asignaciones.length === 0) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <p className="text-sm text-text-muted">¡Hola!</p>
          <h1 className="text-2xl font-serif font-bold mt-1">{profile?.nombre}</h1>
        </div>

        <div className="card text-center py-12">
          <div className="w-16 h-16 bg-piernas rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ClipboardList size={28} className="text-text" />
          </div>
          <p className="font-medium mb-1">Tu rutina está en camino</p>
          <p className="text-sm text-text-muted max-w-xs mx-auto">
            Tu entrenador está preparando tu plan personalizado. Vas a verlo acá apenas esté listo.
          </p>
        </div>
      </div>
    )
  }

  const hoy = diaDeHoy()
  const { porDia, sinDia } = agruparPorDia(asignaciones)
  const hayCronograma = asignaciones.some((a) => a.dia_semana)
  // Sin cronograma armado, el socio ve todas sus rutinas como antes
  const rutinasDelDia = hayCronograma ? porDia[diaSeleccionado] : sinDia

  const elegirDia = (n) => {
    setDiaSeleccionado(n)
    setRutinaSeleccionada(porDia[n][0] || null)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <p className="text-sm text-text-muted">¡Hola!</p>
        <h1 className="text-2xl font-serif font-bold mt-1">{profile?.nombre}</h1>
      </div>

      {/* Tira de la semana */}
      {hayCronograma && (
        <div className="mb-4">
          <p className="label-caps mb-2">Tu semana</p>
          <div className="flex gap-1.5">
            {DIAS.map((d) => {
              const entrena = porDia[d.n].length > 0
              const esHoy = d.n === hoy
              const activo = d.n === diaSeleccionado
              return (
                <button
                  key={d.n}
                  onClick={() => elegirDia(d.n)}
                  className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border transition-colors ${
                    activo
                      ? 'bg-primary border-primary text-white'
                      : entrena
                        ? 'bg-primary-light/50 border-primary/25 text-primary-dark'
                        : 'bg-surface border-border text-text-muted'
                  }`}
                >
                  <span className="text-[10px] font-medium">{d.corto}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      activo ? 'bg-white' : entrena ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                  {esHoy && (
                    <span className={`text-[8px] uppercase tracking-wide ${activo ? 'text-white/80' : 'text-primary'}`}>
                      hoy
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Si el dia elegido tiene mas de una rutina, cual hacer */}
      {rutinasDelDia.length > 1 && (
        <div className="mb-4">
          <p className="label-caps mb-2">Elegí cuál entrenás</p>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {rutinasDelDia.map((a) => (
              <button
                key={a.id}
                onClick={() => setRutinaSeleccionada(a)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                  rutinaSeleccionada?.id === a.id
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border text-text-muted hover:text-text'
                }`}
              >
                {a.rutina?.nombre}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dia de descanso */}
      {hayCronograma && rutinasDelDia.length === 0 && (
        <div className="card text-center py-10 mb-4">
          <div className="w-14 h-14 bg-espalda rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Moon size={24} className="text-text" />
          </div>
          <p className="font-medium mb-1">
            {diaSeleccionado === hoy ? 'Hoy descansás' : `${nombreDia(diaSeleccionado)} es descanso`}
          </p>
          <p className="text-sm text-text-muted max-w-xs mx-auto">
            El descanso es parte del entrenamiento. Tocá otro día para ver qué te toca.
          </p>
        </div>
      )}

      {/* Card de la rutina seleccionada */}
      {rutinaSeleccionada && (
        <div className="bg-secondary text-white rounded-xl p-5 mb-6">
          <p className="text-xs uppercase tracking-wider text-white/60 mb-1">
            {!hayCronograma
              ? 'Tu rutina'
              : diaSeleccionado === hoy
                ? 'Entrenamiento de hoy'
                : nombreDia(diaSeleccionado)}
          </p>
          <h2 className="text-xl font-serif font-bold">{rutinaSeleccionada.rutina.nombre}</h2>
          {rutinaSeleccionada.rutina.descripcion && (
            <p className="text-sm text-white/70 mt-1">{rutinaSeleccionada.rutina.descripcion}</p>
          )}
          <div className="flex items-center gap-2 mt-3">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize text-text ${OBJETIVO_COLORES[rutinaSeleccionada.rutina.objetivo]}`}>
              {rutinaSeleccionada.rutina.objetivo}
            </span>
            <span className="text-xs text-white/60">
              {ejercicios.length} ejercicio{ejercicios.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}

      {rutinaSeleccionada && (
      <p className="text-xs text-text-muted uppercase tracking-wider font-medium mb-3">
        Ejercicios
      </p>
      )}

      {!rutinaSeleccionada ? null : ejercicios.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-sm text-text-muted">
            Esta rutina todavía no tiene ejercicios.
          </p>
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {ejercicios.map((re, idx) => {
            const musculos = normalizarMusculos(re.ejercicio?.muscles).length
              ? normalizarMusculos(re.ejercicio.muscles)
              : MUSCULOS_POR_GRUPO[re.ejercicio?.grupo_muscular] || []

            return (
            <button
              key={re.id}
              onClick={() => re.ejercicio && setEjercicioViendo(re.ejercicio)}
              className="card flex items-center gap-3 w-full text-left hover:border-primary transition-colors"
            >
              <span className="text-text-muted text-sm font-medium w-5 text-center">
                {idx + 1}
              </span>
              {re.ejercicio?.imagen_url ? (
                <img
                  src={re.ejercicio.imagen_url}
                  alt={re.ejercicio.nombre}
                  className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-border"
                />
              ) : musculos.length > 0 ? (
                <div className="w-10 h-10 rounded-lg bg-bg border border-border flex-shrink-0 overflow-hidden">
                  <MapaAnatomico musculos={musculos} zoom className="w-full h-full" />
                </div>
              ) : (
                <div className={`w-10 h-10 ${COLORES_GRUPO[re.ejercicio?.grupo_muscular]} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Dumbbell size={16} className="text-text" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{re.ejercicio?.nombre}</p>
                <p className="text-xs text-text-muted">
                  {re.series_sugeridas} × {re.reps_sugeridas}
                  {re.peso_sugerido ? ` · ${re.peso_sugerido}kg` : ''}
                  {` · ${re.descanso_seg}s descanso`}
                </p>
                {re.notas && (
                  <p className="text-xs text-primary mt-1 italic flex items-center gap-1">
                    <StickyNote size={12} className="flex-shrink-0" />
                    {re.notas}
                  </p>
                )}
              </div>
              <Eye size={16} className="text-text-muted flex-shrink-0" />
            </button>
            )
          })}
        </div>
      )}

      {rutinaSeleccionada && ejercicios.length > 0 && (
        <button
          className="btn-primary flex items-center justify-center gap-2"
          onClick={() => navigate(`/entrenar/${rutinaSeleccionada.rutina_id}`)}
        >
          <Play size={18} />
          Empezar entrenamiento
        </button>
      )}

      {ejercicioViendo && (
        <FichaEjercicioModal
          ejercicio={ejercicioViendo}
          onClose={() => setEjercicioViendo(null)}
        />
      )}
    </div>
  )
}