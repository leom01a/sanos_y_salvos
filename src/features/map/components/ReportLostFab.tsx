import { MapPin, Search, Stethoscope, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReportLostFabProps {
  isSelecting: boolean;
  onStart: () => void;
  onCancel: () => void;
  onSearchLost: () => void;
  isSearchingLost: boolean;
  onSearchVets: () => void;
  isSearchingVets: boolean;
}

export function ReportLostFab({
  isSelecting,
  onStart,
  onCancel,
  onSearchLost,
  isSearchingLost,
  onSearchVets,
  isSearchingVets,
}: ReportLostFabProps) {
  return (
    <div className="absolute bottom-6 right-6 z-[1000] flex flex-col items-end gap-2">
      {isSelecting && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-carbon px-4 py-2 text-sm font-bold text-white shadow-lg"
        >
          Toca el mapa donde viste o perdiste a la mascota
        </motion.div>
      )}

      {isSelecting ? (
        <motion.button
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          onClick={onCancel}
          aria-label="Cancelar reporte"
          className="flex items-center gap-2 rounded-2xl bg-gray-700 px-5 py-3 font-bold text-white shadow-lg hover:bg-gray-800"
        >
          <X size={18} />
          Cancelar
        </motion.button>
      ) : (
        <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onSearchVets}
            disabled={isSearchingVets}
            aria-label="Buscar veterinarias cercanas"
            className="flex items-center gap-2 rounded-2xl bg-carbon px-5 py-3 font-bold text-white shadow-lg hover:opacity-90 disabled:opacity-60"
          >
            {isSearchingVets ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <Stethoscope size={18} />
            )}
            Buscar veterinarias cercanas
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onSearchLost}
            disabled={isSearchingLost}
            aria-label="Buscar mascotas cercanas"
            className="flex items-center gap-2 rounded-2xl bg-verde-400 px-5 py-3 font-bold text-white shadow-lg hover:bg-verde-500 disabled:opacity-60"
          >
            {isSearchingLost ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <Search size={18} />
            )}
            Buscar mascotas cercanas
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onStart}
            aria-label="Reportar mascota perdida"
            className="flex items-center gap-2 rounded-2xl bg-terracota-500 px-5 py-3 font-bold text-white shadow-lg hover:bg-terracota-600"
          >
            <MapPin size={18} />
            Reportar mascota perdida
          </motion.button>
        </>
      )}
    </div>
  );
}
