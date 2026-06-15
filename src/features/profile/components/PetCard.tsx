import { useState } from 'react';
import { Pencil, Trash2, Home, AlertTriangle } from 'lucide-react';
import type { PetDto } from '@/types/api';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { EditPetModal } from './EditPetModal';
import { useDeletePet, useMarkFound, useMarkLost } from '../hooks/useMyPets';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import toast from 'react-hot-toast';

const typeEmoji: Record<string, string> = { DOG: '🐕', CAT: '🐈', OTHER: '🐾' };

interface PetCardProps {
  pet: PetDto;
}

export function PetCard({ pet }: PetCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const markFound = useMarkFound(pet.id);
  const markLost = useMarkLost(pet.id);
  const deletePet = useDeletePet(pet.id);

  const handleMarkFound = async () => {
    try {
      await markFound.mutateAsync();
      toast.success('¡Marcada como encontrada! 🎉');
    } catch (err) {
      toast.error(parseProblemDetails(err).detail);
    }
  };

  const handleMarkLost = async () => {
    try {
      await markLost.mutateAsync();
      toast.success('Mascota marcada como perdida.');
    } catch (err) {
      toast.error(parseProblemDetails(err).detail);
    }
  };

  const handleDelete = async () => {
    try {
      await deletePet.mutateAsync();
      toast.success('Mascota eliminada.');
      setDeleteOpen(false);
    } catch (err) {
      toast.error(parseProblemDetails(err).detail);
    }
  };

  return (
    <>
      <div className="card flex gap-4">
        {pet.imageUrl ? (
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="h-20 w-20 flex-shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-xl bg-crema-100 text-3xl">
            {typeEmoji[pet.type] ?? '🐾'}
          </div>
        )}

        <div className="flex flex-1 flex-col">
          <div className="mb-1 flex items-start justify-between gap-2">
            <div>
              <p className="font-extrabold text-carbon">
                {pet.name}{' '}
                <span className="text-sm font-normal text-gray-400">
                  ({typeEmoji[pet.type]} {pet.age} año{pet.age !== 1 ? 's' : ''})
                </span>
              </p>
              {pet.description && (
                <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">{pet.description}</p>
              )}
            </div>
            <span className={pet.lost ? 'badge-lost' : 'badge-home'}>
              {pet.lost ? '⚠️ Perdida' : '✅ En casa'}
            </span>
          </div>

          <div className="mt-auto flex flex-wrap gap-2">
            <button
              onClick={() => setEditOpen(true)}
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1 text-xs font-semibold text-carbon hover:bg-crema-100"
            >
              <Pencil size={12} /> Editar
            </button>

            {pet.lost ? (
              <button
                onClick={() => void handleMarkFound()}
                disabled={markFound.isPending}
                className="flex items-center gap-1 rounded-lg border border-verde-300 px-3 py-1 text-xs font-semibold text-verde-600 hover:bg-verde-50 disabled:opacity-50"
              >
                <Home size={12} /> Marcar encontrada
              </button>
            ) : (
              <button
                onClick={() => void handleMarkLost()}
                disabled={markLost.isPending}
                className="flex items-center gap-1 rounded-lg border border-amber-300 px-3 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 disabled:opacity-50"
              >
                <AlertTriangle size={12} /> Marcar perdida
              </button>
            )}

            <button
              onClick={() => setDeleteOpen(true)}
              className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
            >
              <Trash2 size={12} /> Eliminar
            </button>
          </div>
        </div>
      </div>

      {editOpen && <EditPetModal pet={pet} onClose={() => setEditOpen(false)} />}

      <ConfirmDialog
        open={deleteOpen}
        title="Eliminar mascota"
        message={`¿Seguro que quieres eliminar a ${pet.name}? Esta acción no se puede deshacer.`}
        confirmLabel="Sí, eliminar"
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteOpen(false)}
        loading={deletePet.isPending}
      />
    </>
  );
}
