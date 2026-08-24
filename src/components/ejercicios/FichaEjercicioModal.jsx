import { X, Pencil } from 'lucide-react'
import FichaEjercicio from './FichaEjercicio'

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

export default function FichaEjercicioModal({ ejercicio, onClose, onEditar }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4">
      <div className="bg-surface rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface flex justify-between items-start gap-3 p-4 border-b border-border z-10">
          <div className="flex-1 min-w-0">
            <h2 className="font-serif font-bold text-lg leading-tight">{ejercicio.nombre}</h2>
            <span
              className={`inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${
                COLORES_GRUPO[ejercicio.grupo_muscular] || 'bg-border'
              }`}
            >
              {ejercicio.grupo_muscular}
            </span>
          </div>
          <div className="flex gap-1.5 flex-shrink-0">
            {onEditar && (
              <button
                onClick={onEditar}
                className="w-9 h-9 rounded-lg bg-bg border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors"
                title="Editar ejercicio"
              >
                <Pencil size={16} />
              </button>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-4">
          {ejercicio.imagen_url && (
            <img
              src={ejercicio.imagen_url}
              alt={ejercicio.nombre}
              className="w-full h-44 object-cover rounded-xl border border-border mb-4"
            />
          )}

          <FichaEjercicio ejercicio={ejercicio} />

          {ejercicio.descripcion && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="label-caps mb-1.5">Descripción</p>
              <p className="text-sm text-text-muted">{ejercicio.descripcion}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
