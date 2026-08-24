import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'

const MS_POR_FRAME = 1300

// free-exercise-db trae 2 fotos por ejercicio: inicio y fin del movimiento.
// Alternarlas con crossfade se lee como un GIF y muestra el recorrido completo
// sin el peso de un video.
export default function ImagenEjecucion({ frames, alt, className = '' }) {
  const [visible, setVisible] = useState(0)
  const [cargadas, setCargadas] = useState([false, false])
  const [fallo, setFallo] = useState(false)

  const ambasListas = cargadas[0] && cargadas[1]

  useEffect(() => {
    setVisible(0)
    setCargadas([false, false])
    setFallo(false)
  }, [frames?.[0]])

  useEffect(() => {
    if (!ambasListas) return
    const t = setInterval(() => setVisible((v) => (v === 0 ? 1 : 0)), MS_POR_FRAME)
    return () => clearInterval(t)
  }, [ambasListas])

  if (!frames || frames.length < 2 || fallo) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-bg border border-border rounded-xl text-text-muted p-4 ${className}`}
      >
        <ImageOff size={26} />
        <p className="text-[11px] text-center leading-tight">
          Sin foto de referencia para este ejercicio
        </p>
      </div>
    )
  }

  const marcarCargada = (i) =>
    setCargadas((prev) => {
      const copia = [...prev]
      copia[i] = true
      return copia
    })

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      {frames.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? `${alt} — posición inicial` : `${alt} — posición final`}
          onLoad={() => marcarCargada(i)}
          onError={() => setFallo(true)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          style={{ opacity: ambasListas ? (visible === i ? 1 : 0) : i === 0 ? 1 : 0 }}
        />
      ))}

      {!cargadas[0] && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-border border-t-primary rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
