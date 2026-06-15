import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { MapPin, Stethoscope } from 'lucide-react';
import { AppFooter } from '@/components/Layout/AppFooter';
import { AppHeader } from '@/components/Layout/AppHeader';
import { PetDecorations } from '@/components/ui/PetDecorations';
import { useAuth } from '@/auth/useAuth';
import { ROLE_ADMIN, ROLE_REFUGIO } from '@/types/api';
import { useMyVet, useCreateVet, useUpdateMyVet } from '@/features/profile/hooks/useMyVet';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { parseProblemDetails } from '@/lib/parseProblemDetails';

const schema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  address: z.string().min(5, 'Dirección requerida'),
  phone: z.string().min(7, 'Teléfono requerido'),
});

type FormValues = z.infer<typeof schema>;

export function RegisterVetPage() {
  const { hasRole } = useAuth();
  const canRegister = hasRole(ROLE_REFUGIO) || hasRole(ROLE_ADMIN);

  return (
    <div className="relative min-h-screen bg-crema-50">
      <PetDecorations />
      <AppHeader />
      <main className="mx-auto max-w-lg px-4 py-10">
        <h1 className="mb-6 animate-fade-in-up text-2xl font-extrabold text-carbon">Mi veterinaria</h1>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {canRegister ? <VetFormSection /> : <ContactMessage />}
        </div>
      </main>
      <AppFooter />
    </div>
  );
}

function ContactMessage() {
  return (
    <div className="card flex flex-col items-center gap-4 py-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-verde-100">
        <Stethoscope size={30} className="text-verde-400" />
      </div>
      <p className="text-gray-600">
        Para registrar tu veterinaria contáctanos a{' '}
        <a
          href="mailto:sanosysalvos@organizacion.org"
          className="font-bold text-terracota-500 hover:underline"
        >
          sanosysalvos@organizacion.org
        </a>
      </p>
    </div>
  );
}

function MapClickHandler({ onSelect }: { onSelect: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onSelect(e.latlng.lat, e.latlng.lng) });
  return null;
}

function LocationPickerOverlay({
  initial,
  onConfirm,
  onCancel,
}: {
  initial: [number, number];
  onConfirm: (lat: number, lng: number) => void;
  onCancel: () => void;
}) {
  const [pos, setPos] = useState<[number, number]>(initial);
  return (
    <div className="fixed inset-0 z-[3000] flex flex-col">
      <div className="flex items-center justify-between bg-white px-4 py-3 shadow-md">
        <button
          onClick={onCancel}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          Cancelar
        </button>
        <span className="text-sm font-semibold text-carbon">Toca el mapa para elegir ubicación</span>
        <button
          onClick={() => onConfirm(pos[0], pos[1])}
          className="rounded-lg bg-terracota-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-terracota-600"
        >
          Confirmar
        </button>
      </div>
      <div className="flex-1">
        <MapContainer
          center={initial}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          className="cursor-crosshair"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <MapClickHandler onSelect={(lat, lng) => setPos([lat, lng])} />
          <Marker position={pos} />
        </MapContainer>
      </div>
    </div>
  );
}

function VetFormSection() {
  const { user } = useAuth();
  const { data: vet, isLoading } = useMyVet();
  const { mutateAsync: createVet, isPending: isCreating } = useCreateVet();
  const { mutateAsync: updateVet, isPending: isUpdating } = useUpdateMyVet();

  const isEditing = !!vet;
  const isPending = isCreating || isUpdating;

  const defaultCoords: [number, number] = vet ? [vet.latitude, vet.longitude] : [-33.45, -70.67];

  const [coords, setCoords] = useState<[number, number]>(defaultCoords);
  const [imageUrl, setImageUrl] = useState(vet?.imageUrl ?? '');
  const [pickerOpen, setPickerOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: vet?.name ?? '',
      address: vet?.address ?? '',
      phone: vet?.phone ?? '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      if (isEditing) {
        await updateVet({
          ...data,
          latitude: coords[0],
          longitude: coords[1],
          imageUrl: imageUrl || undefined,
        });
        toast.success('Veterinaria actualizada');
      } else {
        await createVet({
          ...data,
          latitude: coords[0],
          longitude: coords[1],
          imageUrl: imageUrl || undefined,
        });
        toast.success('¡Veterinaria registrada exitosamente!');
      }
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      {pickerOpen && (
        <LocationPickerOverlay
          initial={coords}
          onConfirm={(lat, lng) => {
            setCoords([lat, lng]);
            setPickerOpen(false);
          }}
          onCancel={() => setPickerOpen(false)}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card flex flex-col gap-4">
        <div>
          <label className="label">Nombre de la veterinaria</label>
          <input
            className="input"
            placeholder="Ej: Clínica Veterinaria San Roque"
            {...register('name')}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="label">Dirección</label>
          <input
            className="input"
            placeholder="Ej: Av. Providencia 1234"
            {...register('address')}
          />
          {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
        </div>

        <div>
          <label className="label">Teléfono</label>
          <input className="input" placeholder="Ej: +56 9 1234 5678" {...register('phone')} />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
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

        <div>
          <label className="label">Ubicación</label>
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
            <MapPin size={15} className="flex-shrink-0 text-terracota-500" />
            <span className="flex-1 text-sm text-gray-600">
              {coords[0].toFixed(5)}, {coords[1].toFixed(5)}
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="rounded-lg bg-terracota-500 px-3 py-1 text-xs font-bold text-white hover:bg-terracota-600"
            >
              Elegir ubicación
            </button>
          </div>
        </div>

        <button type="submit" disabled={isPending} className="btn-primary mt-2 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              {isEditing ? 'Actualizando...' : 'Registrando...'}
            </span>
          ) : isEditing ? (
            'Actualizar veterinaria'
          ) : (
            'Registrar veterinaria'
          )}
        </button>
      </form>
    </>
  );
}
