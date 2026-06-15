import { useState } from 'react';
import { Pencil, Stethoscope, AlertCircle } from 'lucide-react';
import { useAuth } from '@/auth/useAuth';
import { ROLE_REFUGIO } from '@/types/api';
import { useMyVet } from '../hooks/useMyVet';
import { EditVetModal } from './EditVetModal';

export function MyVetCard() {
  const { hasRole } = useAuth();
  const isVet = hasRole(ROLE_REFUGIO);
  const { data: vet, isLoading, isError } = useMyVet();
  const [editOpen, setEditOpen] = useState(false);

  if (!isVet) {
    return (
      <section>
        <h2 className="mb-4 text-xl font-extrabold text-carbon">Mi veterinaria</h2>
        <div className="card flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-verde-100">
            <Stethoscope size={22} className="text-verde-400" />
          </div>
          <div>
            <p className="font-bold text-carbon">¿Tienes una veterinaria?</p>
            <p className="mt-1 text-sm text-gray-500">
              Contáctanos en{' '}
              <a
                href="mailto:contacto@sanosysalvos.cl"
                className="font-semibold text-terracota-500 hover:underline"
              >
                contacto@sanosysalvos.cl
              </a>{' '}
              para activar tu cuenta como veterinaria. Un administrador revisará tu solicitud y
              asignará el rol correspondiente.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-xl font-extrabold text-carbon">Mi veterinaria</h2>

      {isLoading && (
        <div className="flex justify-center py-8">
          <div className="h-7 w-7 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
        </div>
      )}

      {isError && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={16} /> No se pudo cargar la información de tu veterinaria.
        </div>
      )}

      {vet && (
        <div className="card">
          <div className="mb-3 flex items-start gap-4">
            {vet.imageUrl ? (
              <img
                src={vet.imageUrl}
                alt={vet.name}
                className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-verde-100">
                <Stethoscope size={26} className="text-verde-400" />
              </div>
            )}
            <div className="flex-1">
              <p className="font-extrabold text-carbon">{vet.name}</p>
              <p className="text-sm text-gray-500">📍 {vet.address}</p>
              <p className="text-sm text-gray-500">📞 {vet.phone}</p>
            </div>
          </div>

          <button
            onClick={() => setEditOpen(true)}
            className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold text-carbon hover:bg-crema-100"
          >
            <Pencil size={14} /> Editar
          </button>
        </div>
      )}

      {editOpen && vet && <EditVetModal vet={vet} onClose={() => setEditOpen(false)} />}
    </section>
  );
}
