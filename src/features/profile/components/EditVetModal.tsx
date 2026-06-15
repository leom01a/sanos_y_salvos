import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { useAuth } from '@/auth/useAuth';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { useUpdateMyVet } from '../hooks/useMyVet';
import type { VetDto } from '@/types/api';

const schema = z.object({
  name: z.string().min(1, 'Requerido').max(100),
  address: z.string().min(1, 'Requerido').max(200),
  phone: z.string().min(1, 'Requerido').max(30),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
});

type FormValues = z.infer<typeof schema>;

interface EditVetModalProps {
  vet: VetDto;
  onClose: () => void;
}

export function EditVetModal({ vet, onClose }: EditVetModalProps) {
  const { user } = useAuth();
  const [imageUrl, setImageUrl] = useState(vet.imageUrl ?? '');
  const updateVet = useUpdateMyVet();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: vet.name,
      address: vet.address,
      phone: vet.phone,
      latitude: vet.latitude,
      longitude: vet.longitude,
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await updateVet.mutateAsync({
        ...data,
        imageUrl: imageUrl || undefined,
      });
      toast.success('Veterinaria actualizada');
      onClose();
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-xl" style={{ maxHeight: '90vh' }}>
        <div className="flex items-center justify-between border-b border-crema-100 px-6 py-4">
          <h2 className="text-lg font-extrabold text-carbon">Editar veterinaria</h2>
          <button onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1 hover:bg-crema-100">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-6">
          <div>
            <label className="label">Nombre de la veterinaria</label>
            <input className="input" {...register('name')} />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="label">Dirección</label>
            <input className="input" placeholder="Av. Apoquindo 1234" {...register('address')} />
            {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address.message}</p>}
          </div>

          <div>
            <label className="label">Teléfono</label>
            <input className="input" placeholder="+56 2 2222 3333" {...register('phone')} />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="label">Latitud</label>
              <input type="number" step="any" className="input" {...register('latitude')} />
            </div>
            <div className="flex-1">
              <label className="label">Longitud</label>
              <input type="number" step="any" className="input" {...register('longitude')} />
            </div>
          </div>

          <div>
            <label className="label">Foto (opcional)</label>
            <ImageUpload
              bucket="vets"
              ownerId={user?.username ?? 'anon'}
              value={imageUrl}
              onChange={setImageUrl}
              onError={(err) => toast.error(err.message)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" disabled={isSubmitting || updateVet.isPending} className="btn-primary flex-1">
              {(isSubmitting || updateVet.isPending) ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : null}
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
