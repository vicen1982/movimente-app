import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Dumbbell, Ruler, StickyNote } from 'lucide-react'
import ProgresoFuerza from '../../components/progreso/ProgresoFuerza'
import EvolucionCorporal from '../../components/evaluaciones/EvolucionCorporal'
import { formatearFecha, GRUPOS_ANTRO, calcularIMC } from '../../lib/antropometria'

// Lo que el profe escribe en las evaluaciones lo lee el socio, asi que se
// muestra como un mensaje suyo y no como una observacion al pie.
function NotaDelProfe({ texto, conTitulo }) {
  return (
    <div className="mt-3 pt-3 border-t border-border flex items-start gap-2">
      <StickyNote size={14} className="text-primary flex-shrink-0 mt-0.5" />
      <div className="min-w-0">
        {conTitulo && <p className="text-[10px] label-caps text-primary">Nota de tu entrenador</p>}
        <p className="text-xs text-text-muted">{texto}</p>
      </div>
    </div>
  )
}

export default function Progreso() {
  const { profile } = useOutletContext()
  const [tab, setTab] = useState('fuerza')
  const [evaluaciones, setEvaluaciones] = useState([])
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (profile?.id) cargarEvaluaciones()
  }, [profile?.id])

  const cargarEvaluaciones = async () => {
    try {
      const [antroRes, funcRes] = await Promise.all([
        supabase
          .from('evaluaciones_antropometricas')
          .select('*')
          .eq('socio_id', profile.id)
          .order('fecha', { ascending: false }),
        supabase
          .from('evaluaciones_funcionales')
          .select('*')
          .eq('socio_id', profile.id)
          .order('fecha', { ascending: false }),
      ])

      if (antroRes.error) throw antroRes.error
      if (funcRes.error) throw funcRes.error

      setEvaluaciones(antroRes.data || [])
      setTests(funcRes.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const ultima = evaluaciones[0]

  return (
    <div className="p-6">
      <div className="mb-5">
        <p className="text-sm text-text-muted">Tu</p>
        <h1 className="text-2xl font-serif font-bold mt-1">Progreso</h1>
      </div>

      <div className="flex bg-surface border border-border rounded-xl p-1 mb-5">
        <button
          onClick={() => setTab('fuerza')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
            tab === 'fuerza' ? 'bg-primary text-white shadow-sm' : 'text-text-muted'
          }`}
        >
          <Dumbbell size={15} />
          Fuerza
        </button>
        <button
          onClick={() => setTab('cuerpo')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
            tab === 'cuerpo' ? 'bg-primary text-white shadow-sm' : 'text-text-muted'
          }`}
        >
          <Ruler size={15} />
          Cuerpo
        </button>
      </div>

      {tab === 'fuerza' && <ProgresoFuerza profile={profile} />}

      {tab === 'cuerpo' && (
        loading ? (
          <p className="text-center text-text-muted py-12">Cargando mediciones...</p>
        ) : error ? (
          <div className="card bg-red-50 border-red-200 text-red-700 text-sm">
            Error: {error}
          </div>
        ) : (
          <>
            <EvolucionCorporal evaluaciones={evaluaciones} />

            {/* Detalle de la última medición */}
            {ultima && (
              <div className="mt-6">
                <p className="label-caps mb-2">Tu última medición</p>
                <div className="card">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium">{formatearFecha(ultima.fecha)}</p>
                    {calcularIMC(ultima.peso_kg, ultima.altura_cm) && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-primary-light text-primary-dark">
                        IMC {calcularIMC(ultima.peso_kg, ultima.altura_cm)}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-x-3 gap-y-2">
                    {GRUPOS_ANTRO.flatMap((g) => g.campos)
                      .filter((c) => ultima[c.key] != null)
                      .map((c) => (
                        <div key={c.key}>
                          <p className="text-sm font-bold">
                            {ultima[c.key]}{' '}
                            <span className="text-xs font-normal text-text-muted">{c.unidad}</span>
                          </p>
                          <p className="text-[10px] label-caps">{c.label}</p>
                        </div>
                      ))}
                  </div>
                  {ultima.notas && <NotaDelProfe texto={ultima.notas} conTitulo />}
                </div>
              </div>
            )}

            {/* Tests funcionales */}
            {tests.length > 0 && (
              <div className="mt-6">
                <p className="label-caps mb-2">Tus tests</p>
                <div className="space-y-2">
                  {tests.map((t) => (
                    <div key={t.id} className="card">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{t.tipo}</p>
                          <p className="text-xs text-text-muted">{formatearFecha(t.fecha)}</p>
                        </div>
                        <p className="text-xl font-bold flex-shrink-0">
                          {t.resultado}{' '}
                          <span className="text-xs font-normal text-text-muted">{t.unidad}</span>
                        </p>
                      </div>
                      {t.notas && <NotaDelProfe texto={t.notas} />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )
      )}
    </div>
  )
}
