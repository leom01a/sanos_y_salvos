import { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { useMyPets } from '../hooks/useMyPets';
import { PetCard } from './PetCard';
import { CreatePetModal } from './CreatePetModal';

export function PetList() {
  const { data: pets, isLoading, isError } = useMyPets();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-carbon">Mis mascotas</h2>
        <button onClick={() => setCreateOpen(true)} className="btn-primary py-2 text-sm">
          <Plus size={16} /> Agregar
        </button>
      </div>

      {isLoading && (
        <div className="flex justify-center py-8">
          <div className="h-7 w-7 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
        </div>
      )}

      {isError && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={16} /> Error al cargar tus mascotas.
        </div>
      )}

      {!isLoading && !isError && (
        <>
          {pets?.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-crema-300 py-10 text-center">
              <p className="text-3xl">🐾</p>
              <p className="mt-2 font-semibold text-gray-500">Aún no tienes mascotas registradas</p>
              <button onClick={() => setCreateOpen(true)} className="btn-primary mt-4 py-2 text-sm">
                <Plus size={16} /> Agregar primera mascota
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {pets?.map((pet) => <PetCard key={pet.id} pet={pet} />)}
            </div>
          )}
        </>
      )}

      {createOpen && <CreatePetModal onClose={() => setCreateOpen(false)} />}
    </section>
  );
}
