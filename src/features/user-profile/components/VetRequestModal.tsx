import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCreateVetRequest } from '../hooks/useVetRequest';
import { parseProblemDetails } from '@/lib/parseProblemDetails';

const schema = z.object({
  clinicName: z.string().min(1, 'Requerido').max(200),
  address: z.string().max(300).optional(),
  phone: z.string().max(30).optional(),
  rutClinica: z.string().max(12).optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  onClose: () => void;
  initialData?: { clinicName?: string; address?: string; phone?: string; rutClinica?: string };
  mode?: 'create' | 'update';
}

export function VetRequestModal({ onClose, initialData, mode = 'create' }: Props) {
  const { mutateAsync: createRequest, isPending } = useCreateVetRequest();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: initialData ?? {} });

  const onSubmit = async (data: FormValues) => {
    try {
      await createRequest(data);
      toast.success(mode === 'update' ? 'Datos actualizados correctamente.' : 'Solicitud enviada. El equipo de Sanos y Salvos la revisará pronto.');
      onClose();
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail || 'No se pudo enviar la solicitud.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-crema-100 px-6 py-4">
          <h2 className="text-lg font-extrabold text-carbon">
            {mode === 'update' ? 'Actualizar datos de la veterinaria' : 'Solicitar acceso como veterinaria'}
          </h2>
          <button onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1 hover:bg-crema-100">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4 p-6">
          <p className="text-sm text-gray-500">
            Completa los datos de tu clínica. El equipo de Sanos y Salvos revisará tu solicitud
            y te notificará por email cuando esté aprobada.
          </p>

          <div>
            <label className="label">Nombre de la clínica</label>
            <input
              className="input"
              placeholder="Ej: Clínica Veterinaria San Francisco"
              {...register('clinicName')}
            />
            {errors.clinicName && (
              <p className="mt-1 text-xs text-red-600">{errors.clinicName.message}</p>
            )}
          </div>

          <div>
            <label className="label">
              Dirección <span className="font-normal text-gray-400">(opcional)</span>
            </label>
            <input
              className="input"
              placeholder="Ej: Av. Providencia 1234, Santiago"
              {...register('address')}
            />
          </div>

          <div>
            <label className="label">
              Teléfono <span className="font-normal text-gray-400">(opcional)</span>
            </label>
            <input
              className="input"
              placeholder="+56 9 1234 5678"
              {...register('phone')}
            />
          </div>

          <div>
            <label className="label">
              RUT de la clínica <span className="font-normal text-gray-400">(opcional)</span>
            </label>
            <input
              className="input"
              placeholder="12.345.678-9"
              {...register('rutClinica')}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={isPending} className="btn-primary flex-1">
              {isPending ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : null}
              {mode === 'update' ? 'Actualizar datos' : 'Enviar solicitud'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
