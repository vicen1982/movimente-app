import { useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { subirImagenEjercicio } from '../../lib/imagenes'
import { obtenerReferencia } from '../../lib/exerciseDb'
import { MUSCULOS, IDS_MUSCULOS, normalizarMusculos } from '../../lib/musculos'
import { X, Trash2, ImagePlus, Wand2 } from 'lucide-react'

const ZONAS = ['pecho', 'espalda', 'hombros', 'brazos', 'core', 'piernas', 'cardio']

const GRUPOS = [
  { value: 'pecho', label: 'Pecho' },
  { value: 'espalda', label: 'Espalda' },
  { value: 'piernas', label: 'Piernas' },
  { value: 'hombros', label: 'Hombros' },
  { value: 'brazos', label: 'Brazos' },
  { value: 'core', label: 'Core' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'otro', label: 'Otro' },
]

export default function EditarEjercicioModal({ ejercicio, onClose, onActualizado, onEliminado }) {
  const [nombre, setNombre] = useState(ejercicio.nombre)
  const [grupoMuscular, setGrupoMuscular] = useState(ejercicio.grupo_muscular)
  const [descripcion, setDescripcion] = useState(ejercicio.descripcion || '')
  const [imagenUrl, setImagenUrl] = useState(ejercicio.imagen_url || null)
  const [archivo, setArchivo] = useState(null)
  const [preview, setPreview] = useState(null)
  const [muscles, setMuscles] = useState(normalizarMusculos(ejercicio.muscles))
  const [seriesDefault, setSeriesDefault] = useState(ejercicio.series_default || '')
  const [repsDefault, setRepsDefault] = useState(ejercicio.reps_default || '')
  const [tempo, setTempo] = useState(ejercicio.tempo || '')
  const [descansoDefault, setDescansoDefault] = useState(ejercicio.descanso_default || '')
  const [notasTecnicas, setNotasTecnicas] = useState(ejercicio.notas_tecnicas || '')
  const [advertencias, setAdvertencias] = useState(ejercicio.advertencias || '')
  const [sugiriendo, setSugiriendo] = useState(false)
  const [loading, setLoading] = useState(false)
  const [confirmandoEliminar, setConfirmandoEliminar] = useState(false)
  const [error, setError] = useState('')
  const inputArchivo = useRef(null)

  const alternarMusculo = (id) =>
    setMuscles((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]))

  // Completa los músculos desde free-exercise-db según el nombre del ejercicio
  const sugerirMusculos = async () => {
    setSugiriendo(true)
    setError('')
    try {
      const ref = await obtenerReferencia(nombre)
      if (!ref || ref.musculos.length === 0) {
        setError('No encontramos este ejercicio en el catálogo. Marcá los músculos a mano.')
        return
      }
      setMuscles(ref.musculos)
    } catch (err) {
      setError(err.message)
    } finally {
      setSugiriendo(false)
    }
  }

  const handleSeleccionarImagen = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setArchivo(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleGuardar = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      let urlFinal = imagenUrl
      if (archivo) {
        urlFinal = await subirImagenEjercicio(archivo)
      }

      const { data, error } = await supabase
        .from('ejercicios')
        .update({
          nombre: nombre.trim(),
          grupo_muscular: grupoMuscular,
          descripcion: descripcion.trim() || null,
          imagen_url: urlFinal,
          muscles,
          series_default: seriesDefault ? parseInt(seriesDefault) : null,
          reps_default: repsDefault.trim() || null,
          tempo: tempo.trim() || null,
          descanso_default: descansoDefault ? parseInt(descansoDefault) : null,
          notas_tecnicas: notasTecnicas.trim() || null,
          advertencias: advertencias.trim() || null,
        })
        .eq('id', ejercicio.id)
        .select()
        .single()

      if (error) throw error

      onActualizado(data)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEliminar = async () => {
    setError('')
    setLoading(true)

    try {
      const { error } = await supabase
        .from('ejercicios')
        .delete()
        .eq('id', ejercicio.id)

      if (error) throw error

      onEliminado(ejercicio.id)
      onClose()
    } catch (err) {
      setError(err.message)
      setConfirmandoEliminar(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4">
      <div className="bg-surface rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header del modal */}
        <div className="sticky top-0 bg-surface flex justify-between items-center p-4 border-b border-border">
          <h2 className="font-serif font-bold text-lg">Editar ejercicio</h2>
          <button onClick={onClose} className="text-text-muted hover:text-text">
            <X size={22} />
          </button>
        </div>

        {/* Contenido: formulario o confirmación de eliminar */}
        {!confirmandoEliminar ? (
          <form onSubmit={handleGuardar} className="p-4 space-y-4">
            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Nombre del ejercicio
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Grupo muscular
              </label>
              <div className="grid grid-cols-4 gap-2">
                {GRUPOS.map((g) => (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => setGrupoMuscular(g.value)}
                    className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors ${
                      grupoMuscular === g.value
                        ? 'bg-primary text-white'
                        : 'bg-bg border border-border text-text-muted'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Descripción <span className="lowercase font-normal">(opcional)</span>
              </label>
              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                className="input-field resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Imagen del ejercicio <span className="lowercase font-normal">(opcional)</span>
              </label>
              <input
                ref={inputArchivo}
                type="file"
                accept="image/*"
                onChange={handleSeleccionarImagen}
                className="hidden"
              />
              {preview || imagenUrl ? (
                <div className="relative">
                  <img
                    src={preview || imagenUrl}
                    alt="Imagen del ejercicio"
                    className="w-full h-40 object-cover rounded-xl border border-border"
                  />
                  <div className="absolute top-2 right-2 flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => inputArchivo.current?.click()}
                      className="w-8 h-8 bg-black/60 text-white rounded-lg flex items-center justify-center hover:bg-black/80"
                      title="Cambiar imagen"
                    >
                      <ImagePlus size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => { setArchivo(null); setPreview(null); setImagenUrl(null) }}
                      className="w-8 h-8 bg-black/60 text-white rounded-lg flex items-center justify-center hover:bg-black/80"
                      title="Quitar imagen"
                    >
                      <X size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => inputArchivo.current?.click()}
                  className="w-full h-24 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-1 text-text-muted hover:border-primary hover:text-primary transition-colors"
                >
                  <ImagePlus size={22} />
                  <span className="text-xs">Subir imagen (muestra el músculo trabajado)</span>
                </button>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-text-muted uppercase tracking-wider font-medium">
                  Músculos trabajados
                </label>
                <button
                  type="button"
                  onClick={sugerirMusculos}
                  disabled={sugiriendo || !nombre.trim()}
                  className="flex items-center gap-1 text-xs text-primary font-medium hover:text-primary-dark disabled:opacity-40"
                >
                  <Wand2 size={13} />
                  {sugiriendo ? 'Buscando...' : 'Sugerir'}
                </button>
              </div>

              <div className="space-y-2">
                {ZONAS.map((zona) => {
                  const deZona = IDS_MUSCULOS.filter((id) => MUSCULOS[id].zona === zona)
                  if (deZona.length === 0) return null
                  return (
                    <div key={zona}>
                      <p className="text-[10px] text-text-muted capitalize mb-1">{zona}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {deZona.map((id) => {
                          const activo = muscles.includes(id)
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => alternarMusculo(id)}
                              className={`text-[11px] px-2.5 py-1 rounded-full font-medium transition-colors ${
                                activo
                                  ? 'bg-primary text-white'
                                  : 'bg-bg border border-border text-text-muted hover:border-primary'
                              }`}
                            >
                              {MUSCULOS[id].label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="text-[10px] text-text-muted uppercase tracking-wider font-medium block mb-1">
                  Series
                </label>
                <input
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={seriesDefault}
                  onChange={(e) => setSeriesDefault(e.target.value)}
                  className="input-field !py-2 !px-2 text-center"
                  placeholder="—"
                />
              </div>
              <div>
                <label className="text-[10px] text-text-muted uppercase tracking-wider font-medium block mb-1">
                  Reps
                </label>
                <input
                  type="text"
                  value={repsDefault}
                  onChange={(e) => setRepsDefault(e.target.value)}
                  className="input-field !py-2 !px-2 text-center"
                  placeholder="8-12"
                />
              </div>
              <div>
                <label className="text-[10px] text-text-muted uppercase tracking-wider font-medium block mb-1">
                  Tempo
                </label>
                <input
                  type="text"
                  value={tempo}
                  onChange={(e) => setTempo(e.target.value)}
                  className="input-field !py-2 !px-2 text-center"
                  placeholder="3-1-2-0"
                />
              </div>
              <div>
                <label className="text-[10px] text-text-muted uppercase tracking-wider font-medium block mb-1">
                  Desc.
                </label>
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={descansoDefault}
                  onChange={(e) => setDescansoDefault(e.target.value)}
                  className="input-field !py-2 !px-2 text-center"
                  placeholder="90"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Notas técnicas <span className="lowercase font-normal">(opcional)</span>
              </label>
              <textarea
                value={notasTecnicas}
                onChange={(e) => setNotasTecnicas(e.target.value)}
                className="input-field resize-none"
                rows={2}
                placeholder="Ej: escápulas retraídas, no bloquear el codo..."
              />
            </div>

            <div>
              <label className="text-xs text-text-muted uppercase tracking-wider font-medium block mb-1.5">
                Advertencias <span className="lowercase font-normal">(opcional)</span>
              </label>
              <textarea
                value={advertencias}
                onChange={(e) => setAdvertencias(e.target.value)}
                className="input-field resize-none"
                rows={2}
                placeholder="Ej: evitar con lesión de hombro..."
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </p>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmandoEliminar(true)}
                className="bg-red-50 text-red-600 border border-red-200 font-medium py-3 px-4 rounded-lg hover:bg-red-100 transition-colors"
                disabled={loading}
                title="Eliminar"
              >
                <Trash2 size={18} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-ghost flex-1"
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
                disabled={loading || !nombre.trim()}
              >
                {loading ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-4 space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="font-medium text-red-900 mb-1">¿Eliminar ejercicio?</p>
              <p className="text-sm text-red-700">
                "{ejercicio.nombre}" se va a borrar permanentemente. Esta acción no se puede deshacer.
              </p>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmandoEliminar(false)}
                className="btn-ghost flex-1"
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleEliminar}
                className="bg-red-600 text-white font-medium py-3 px-4 rounded-lg flex-1 hover:bg-red-700 transition-colors disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Eliminando...' : 'Sí, eliminar'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}