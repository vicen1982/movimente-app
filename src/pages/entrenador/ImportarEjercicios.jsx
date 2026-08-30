import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { CATALOGO, ETIQUETA_NIVEL, ETIQUETA_EQUIPO } from '../../lib/catalogoEjercicios'
import { etiquetaMusculo } from '../../lib/musculos'
import MapaAnatomico from '../../components/ejercicios/MapaAnatomico'
import {
  ArrowLeft, Search, X, Check, Download, CheckCircle2, Loader2,
} from 'lucide-react'

const GRUPOS = [
  { value: 'todos', label: 'Todos' },
  { value: 'piernas', label: 'Piernas' },
  { value: 'pecho', label: 'Pecho' },
  { value: 'espalda', label: 'Espalda' },
  { value: 'hombros', label: 'Hombros' },
  { value: 'brazos', label: 'Brazos' },
  { value: 'core', label: 'Core' },
  { value: 'cardio', label: 'Cardio' },
]

const COLORES_GRUPO = {
  pecho: 'bg-pecho', espalda: 'bg-espalda', piernas: 'bg-piernas',
  hombros: 'bg-hombros', brazos: 'bg-brazos', core: 'bg-core',
  cardio: 'bg-cardio', otro: 'bg-border',
}

// Compara nombres ignorando acentos y mayúsculas, para no importar duplicados
function clave(nombre) {
  return (nombre || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

export default function ImportarEjercicios() {
  const navigate = useNavigate()
  const [yaEnBiblioteca, setYaEnBiblioteca] = useState(new Set())
  const [seleccionados, setSeleccionados] = useState(new Set())
  const [busqueda, setBusqueda] = useState('')
  const [grupoActivo, setGrupoActivo] = useState('todos')
  const [loading, setLoading] = useState(true)
  const [importando, setImportando] = useState(false)
  const [error, setError] = useState('')
  const [importados, setImportados] = useState(0)

  useEffect(() => {
    cargarBiblioteca()
  }, [])

  const cargarBiblioteca = async () => {
    try {
      const { data, error: err } = await supabase.from('ejercicios').select('nombre')
      if (err) throw err
      setYaEnBiblioteca(new Set((data || []).map((e) => clave(e.nombre))))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const lista = useMemo(() => {
    const q = clave(busqueda)
    return CATALOGO.filter((e) => {
      const okGrupo = grupoActivo === 'todos' || e.grupo === grupoActivo
      const okBusqueda = !q || clave(e.nombre).includes(q)
      return okGrupo && okBusqueda
    })
  }, [busqueda, grupoActivo])

  const disponibles = lista.filter((e) => !yaEnBiblioteca.has(clave(e.nombre)))

  const alternar = (nombre) => {
    setSeleccionados((prev) => {
      const s = new Set(prev)
      if (s.has(nombre)) s.delete(nombre)
      else s.add(nombre)
      return s
    })
  }

  const seleccionarTodos = () => {
    if (disponibles.every((e) => seleccionados.has(e.nombre))) {
      setSeleccionados((prev) => {
        const s = new Set(prev)
        disponibles.forEach((e) => s.delete(e.nombre))
        return s
      })
    } else {
      setSeleccionados((prev) => {
        const s = new Set(prev)
        disponibles.forEach((e) => s.add(e.nombre))
        return s
      })
    }
  }

  const importar = async () => {
    setImportando(true)
    setError('')
    try {
      const { data: { user } } = await supabase.auth.getUser()

      const filas = CATALOGO
        .filter((e) => seleccionados.has(e.nombre))
        .map((e) => ({
          nombre: e.nombre,
          grupo_muscular: e.grupo,
          muscles: e.muscles,
          db_id: e.dbId,
          equipo: e.equipo,
          nivel: e.nivel,
          notas_tecnicas: e.notas_tecnicas || null,
          advertencias: e.advertencias || null,
          variantes: e.variantes || null,
          creado_por: user.id,
        }))

      if (filas.length === 0) return

      const { error: err } = await supabase.from('ejercicios').insert(filas)
      if (err) throw err

      setImportados(filas.length)
      setSeleccionados(new Set())
      await cargarBiblioteca()
    } catch (err) {
      setError(err.message)
    } finally {
      setImportando(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-center text-text-muted py-12">Cargando catálogo...</p>
      </div>
    )
  }

  const cantSeleccionados = seleccionados.size
  const nuevosEnCatalogo = CATALOGO.filter((e) => !yaEnBiblioteca.has(clave(e.nombre))).length

  return (
    <div className="p-6 pb-32">
      <button
        onClick={() => navigate('/ejercicios')}
        className="flex items-center gap-1 text-sm text-text-muted hover:text-text mb-4"
      >
        <ArrowLeft size={16} />
        Volver a ejercicios
      </button>

      <div className="mb-5">
        <p className="text-sm text-text-muted">Agregar desde el</p>
        <h1 className="text-2xl font-serif font-bold mt-1">Catálogo</h1>
        <p className="text-sm text-text-muted mt-2">
          {nuevosEnCatalogo > 0
            ? `${nuevosEnCatalogo} ejercicios listos para sumar a tu biblioteca, con fotos de ejecución y músculos ya cargados.`
            : 'Ya tenés todos los ejercicios del catálogo en tu biblioteca.'}
        </p>
      </div>

      {importados > 0 && (
        <div className="card bg-primary-light/50 border-primary/25 flex items-center gap-2.5 mb-4">
          <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
          <p className="text-sm text-primary-dark">
            Se agregaron {importados} ejercicio{importados !== 1 ? 's' : ''} a tu biblioteca.
          </p>
        </div>
      )}

      {error && (
        <div className="card bg-red-50 border-red-200 text-red-700 text-sm mb-4">
          Error: {error}
        </div>
      )}

      <div className="relative mb-3">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Buscar en el catálogo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-field pl-10 pr-10"
        />
        {busqueda && (
          <button
            onClick={() => setBusqueda('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-3 -mx-6 px-6 scrollbar-hide">
        {GRUPOS.map((g) => (
          <button
            key={g.value}
            onClick={() => setGrupoActivo(g.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              grupoActivo === g.value
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-muted hover:text-text'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {disponibles.length > 0 && (
        <button
          onClick={seleccionarTodos}
          className="text-xs text-primary font-medium mb-3"
        >
          {disponibles.every((e) => seleccionados.has(e.nombre))
            ? 'Deseleccionar todos'
            : `Seleccionar los ${disponibles.length} de esta vista`}
        </button>
      )}

      <div className="space-y-2">
        {lista.map((e) => {
          const yaEsta = yaEnBiblioteca.has(clave(e.nombre))
          const elegido = seleccionados.has(e.nombre)

          return (
            <button
              key={e.nombre}
              onClick={() => !yaEsta && alternar(e.nombre)}
              disabled={yaEsta}
              className={`card w-full flex items-center gap-3 text-left transition-colors ${
                yaEsta
                  ? 'opacity-50'
                  : elegido
                    ? 'border-primary bg-primary-light/30'
                    : 'hover:border-primary'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center ${COLORES_GRUPO[e.grupo]}`}>
                <MapaAnatomico musculos={e.muscles} className="w-full h-full" zoom />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{e.nombre}</p>
                <p className="text-xs text-text-muted truncate">
                  {e.muscles.slice(0, 3).map(etiquetaMusculo).join(' · ')}
                </p>
                <div className="flex gap-1.5 mt-1">
                  {e.equipo && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg border border-border text-text-muted">
                      {ETIQUETA_EQUIPO[e.equipo] || e.equipo}
                    </span>
                  )}
                  {e.nivel && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg border border-border text-text-muted">
                      {ETIQUETA_NIVEL[e.nivel] || e.nivel}
                    </span>
                  )}
                  {e.variantes && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-light text-accent font-medium">
                      con variantes
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-shrink-0">
                {yaEsta ? (
                  <span className="text-[10px] text-text-muted">ya está</span>
                ) : (
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    elegido ? 'bg-primary border-primary' : 'border-border'
                  }`}>
                    {elegido && <Check size={14} className="text-white" />}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {lista.length === 0 && (
        <div className="card text-center py-10">
          <p className="text-sm text-text-muted">No hay ejercicios con ese filtro.</p>
        </div>
      )}

      {cantSeleccionados > 0 && (
        <div className="fixed bottom-16 left-0 right-0 p-4 bg-surface/95 backdrop-blur border-t border-border z-40">
          <div className="max-w-md mx-auto">
            <button
              onClick={importar}
              disabled={importando}
              className="btn-primary flex items-center justify-center gap-2"
            >
              {importando ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Importando...
                </>
              ) : (
                <>
                  <Download size={18} />
                  Agregar {cantSeleccionados} ejercicio{cantSeleccionados !== 1 ? 's' : ''}
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
