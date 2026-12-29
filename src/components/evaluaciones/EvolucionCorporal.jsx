import { useState, useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip,
} from 'recharts'
import { Ruler, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import {
  metricasDisponibles, formatearFechaCorta, formatearMes,
} from '../../lib/antropometria'

function TooltipCustom({ active, payload, unidad }) {
  if (!active || !payload || payload.length === 0) return null
  const d = payload[0].payload
  return (
    <div className="bg-secondary text-white text-xs rounded-lg px-3 py-2 shadow-lg">
      <p className="font-medium">{d.fechaLarga}</p>
      <p className="text-white/80">
        {d.valor} {unidad}
      </p>
    </div>
  )
}

// La diferencia se muestra sin juicio de valor: subir de peso es bueno para
// quien busca masa y malo para quien busca bajar, asi que nada de verde/rojo.
function Delta({ titulo, diff, unidad }) {
  if (diff === null) {
    return (
      <div className="card">
        <Minus size={14} className="text-text-muted mb-1" />
        <p className="text-xl font-bold">—</p>
        <p className="text-[10px] label-caps">{titulo}</p>
      </div>
    )
  }

  const Icono = diff > 0 ? ArrowUp : diff < 0 ? ArrowDown : Minus
  const signo = diff > 0 ? '+' : ''

  return (
    <div className="card">
      <Icono size={14} className="text-primary mb-1" />
      <p className="text-xl font-bold">
        {signo}
        {Number(diff.toFixed(1))}
        <span className="text-xs font-normal text-text-muted"> {unidad}</span>
      </p>
      <p className="text-[10px] label-caps">{titulo}</p>
    </div>
  )
}

export default function EvolucionCorporal({ evaluaciones = [], nombreSocio }) {
  const [metricaKey, setMetricaKey] = useState(null)

  // De la mas vieja a la mas nueva, que es como se lee un grafico de evolucion
  const ordenadas = useMemo(
    () => [...evaluaciones].sort((a, b) => new Date(a.fecha) - new Date(b.fecha)),
    [evaluaciones]
  )

  const metricas = useMemo(() => metricasDisponibles(ordenadas), [ordenadas])
  const metrica = metricas.find((m) => m.key === metricaKey) || metricas[0]

  if (evaluaciones.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="w-16 h-16 bg-hombros rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Ruler size={28} className="text-text" />
        </div>
        <p className="font-medium mb-1">Sin mediciones todavía</p>
        <p className="text-sm text-text-muted max-w-xs mx-auto">
          {nombreSocio
            ? `Cargá la primera medición de ${nombreSocio} para empezar a seguir su evolución.`
            : 'Cuando tu entrenador te tome la primera medición, vas a ver tu evolución acá.'}
        </p>
      </div>
    )
  }

  const puntos = metrica.puntos.map((p) => ({
    valor: p.valor,
    fecha: formatearFechaCorta(p.fecha),
    fechaLarga: formatearMes(p.fecha),
  }))

  const ultimo = puntos[puntos.length - 1]
  const anterior = puntos.length > 1 ? puntos[puntos.length - 2] : null
  const primero = puntos[0]

  const vsAnterior = anterior ? ultimo.valor - anterior.valor : null
  const vsPrimera = puntos.length > 1 ? ultimo.valor - primero.valor : null

  return (
    <div>
      {/* Que metrica mirar */}
      {metricas.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 -mx-6 px-6 scrollbar-hide">
          {metricas.map((m) => (
            <button
              key={m.key}
              onClick={() => setMetricaKey(m.key)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                m.key === metrica.key
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-muted hover:text-text'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      {/* Valor actual + diferencias */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="card">
          <p className="text-xl font-bold">
            {ultimo.valor}
            <span className="text-xs font-normal text-text-muted"> {metrica.unidad}</span>
          </p>
          <p className="text-[10px] label-caps">hoy</p>
        </div>
        <Delta titulo="vs. anterior" diff={vsAnterior} unidad={metrica.unidad} />
        <Delta titulo="vs. primera" diff={vsPrimera} unidad={metrica.unidad} />
      </div>

      {/* Con una sola medicion no hay linea que dibujar */}
      {puntos.length < 2 ? (
        <div className="card text-center py-8">
          <p className="text-sm font-medium mb-1">Primera medición tomada</p>
          <p className="text-sm text-text-muted max-w-xs mx-auto">
            Con la próxima vas a poder ver cómo cambió esta medición de un mes al otro.
          </p>
        </div>
      ) : (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="label-caps">{metrica.label}</p>
              <p className="text-sm font-medium mt-0.5">
                {puntos.length} mediciones
              </p>
            </div>
            <p className="text-xs text-text-muted">
              desde {primero.fechaLarga}
            </p>
          </div>

          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <LineChart data={puntos} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="fecha"
                  tick={{ fontSize: 10, fill: '#6B6B6B' }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip content={<TooltipCustom unidad={metrica.unidad} />} />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#E85A0C"
                  strokeWidth={2.5}
                  dot={{ fill: '#E85A0C', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#E85A0C' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
