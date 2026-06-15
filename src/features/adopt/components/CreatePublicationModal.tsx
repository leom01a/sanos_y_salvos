import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { useAuth } from '@/auth/useAuth';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import toast from 'react-hot-toast';
import { useCreatePublication } from '../hooks/usePublications';

const IA_URL = import.meta.env.VITE_IA_URL ?? 'http://localhost:8084';

const schema = z.object({
  name: z.string().min(1, 'Requerido').max(100),
  type: z.enum(['DOG', 'CAT', 'OTHER']),
  age: z.coerce.number().int().min(0).optional(),
  description: z.string().max(500).optional(),
  contactInfo: z.string().max(200).optional(),
  breed: z.string().max(100).optional(),
});

type FormValues = z.infer<typeof schema>;

function MapClickHandler({ onSelect }: { onSelect: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onSelect(e.latlng.lat, e.latlng.lng) });
  return null;
}

interface Props {
  onClose: () => void;
}

export function CreatePublicationModal({ onClose }: Props) {
  const { user } = useAuth();
  const [imageUrl, setImageUrl] = useState('');
  const [coords, setCoords] = useState<[number, number]>([-33.45, -70.67]);
  const [rawFile, setRawFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const createPublication = useCreatePublication();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'DOG' },
  });

  const handleAnalyze = async () => {
    if (!rawFile) return;
    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('file', rawFile);
      formData.append('existing_vectors', '[]');
      const res = await fetch(`${IA_URL}/analyze`, { method: 'POST', body: formData });
      const data = await res.json();
      if (data.error) {
        toast.error(data.error);
      } else {
        setValue('breed', data.ai_prediction.breed_es);
        toast.success(`Raza detectada: ${data.ai_prediction.breed_es} (${data.ai_prediction.confidence}% confianza)`);
      }
    } catch {
      toast.error('No se pudo conectar con el reconocedor de razas');
    } finally {
      setAnalyzing(false);
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      await createPublication.mutateAsync({
        ...data,
        imageUrl: imageUrl || undefined,
        latitude: coords[0],
        longitude: coords[1],
      });
      toast.success('Publicación creada. Estará activa por 14 días.');
      onClose();
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl" style={{ maxHeight: '92vh' }}>
        <div className="flex items-center justify-between border-b border-crema-100 px-6 py-4">
          <h2 className="text-lg font-extrabold text-carbon">Nueva publicación de adopción</h2>
          <button onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1 hover:bg-crema-100">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-6">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="label">Nombre de la mascota</label>
              <input className="input" placeholder="Ej: Firulais" {...register('name')} />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
            </div>
            <div className="w-28">
              <label className="label">Edad (años)</label>
              <input type="number" min={0} className="input" placeholder="0" {...register('age')} />
            </div>
          </div>

          <div>
            <label className="label">Tipo</label>
            <select className="input" {...register('type')}>
              <option value="DOG">🐕 Perro</option>
              <option value="CAT">🐈 Gato</option>
              <option value="OTHER">🐾 Otro</option>
            </select>
          </div>

          {/* Raza + reconocedor IA */}
          <div>
            <label className="label">Raza</label>
            <div className="flex items-center gap-2">
              <input
                className="input flex-1"
                placeholder="Ej: Golden Retriever"
                {...register('breed')}
              />
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!rawFile || analyzing}
                title={!rawFile ? 'Sube una foto primero' : 'Reconocer raza con IA'}
                className="flex shrink-0 items-center gap-1.5 rounded-xl border border-terracota-300 bg-terracota-50 px-3 py-2 text-xs font-bold text-terracota-600 transition hover:bg-terracota-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {analyzing ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-terracota-500 border-t-transparent" />
                ) : (
                  <Sparkles size={14} />
                )}
                Reconocer
              </button>
            </div>
            {!rawFile && (
              <p className="mt-1 text-xs text-gray-400">Sube una foto para usar el reconocedor de razas</p>
            )}
          </div>

          <div>
            <label className="label">Descripción</label>
            <textarea
              className="input resize-none"
              rows={3}
              placeholder="Color, raza, características..."
              {...register('description')}
            />
          </div>

          <div>
            <label className="label">Contacto</label>
            <input
              className="input"
              placeholder="+56 9 1234 5678"
              {...register('contactInfo')}
            />
          </div>

          <div>
            <label className="label">Foto (opcional)</label>
            <ImageUpload
              bucket="pets"
              ownerId={user?.username ?? 'anon'}
              value={imageUrl}
              onChange={setImageUrl}
              onFileSelect={setRawFile}
              onError={(err) => toast.error(err.message)}
            />
          </div>

          <div>
            <label className="label">Ubicación (toca el mapa para marcar)</label>
            <div className="h-52 w-full overflow-hidden rounded-xl border border-gray-200">
              <MapContainer center={coords} zoom={13} style={{ height: '100%', width: '100%' }} className="cursor-crosshair">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <MapClickHandler onSelect={(lat, lng) => setCoords([lat, lng])} />
                <Marker position={coords} />
              </MapContainer>
            </div>
            <p className="mt-1 text-xs text-gray-400">
              Lat: {coords[0].toFixed(5)}, Lng: {coords[1].toFixed(5)}
            </p>
          </div>

          <p className="text-xs text-gray-400">Esta publicación expirará automáticamente en 14 días.</p>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancelar</button>
            <button
              type="submit"
              disabled={isSubmitting || createPublication.isPending}
              className="btn-primary flex-1"
            >
              {(isSubmitting || createPublication.isPending) ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : null}
              Publicar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
