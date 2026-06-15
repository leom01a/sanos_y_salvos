import { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { uploadPetImage, uploadVetImage, validateImageFile } from '@/lib/supabase/uploadImage';
import type { BucketName } from '@/lib/supabase/uploadImage';

interface ImageUploadProps {
  bucket: BucketName;
  ownerId: string;
  value?: string;
  onChange: (url: string) => void;
  onFileSelect?: (file: File) => void;
  onError?: (err: Error) => void;
  maxSizeMB?: number;
}

export function ImageUpload({
  bucket,
  ownerId,
  value,
  onChange,
  onFileSelect,
  onError,
  maxSizeMB = 5,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(value ?? null);
  const [uploading, setUploading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    const error = validateImageFile(file);
    if (error) {
      setValidationError(error);
      onError?.(new Error(error));
      return;
    }
    setValidationError(null);
    onFileSelect?.(file);

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);
    setUploading(true);

    try {
      const publicUrl =
        bucket === 'pets'
          ? await uploadPetImage(file, ownerId)
          : await uploadVetImage(file, ownerId);
      onChange(publicUrl);
      // Replace local blob with real URL
      URL.revokeObjectURL(localUrl);
      setPreview(publicUrl);
    } catch (err) {
      const uploadErr = err instanceof Error ? err : new Error('Error al subir imagen');
      setPreview(value ?? null);
      onError?.(uploadErr);
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void handleFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) void handleFile(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onChange('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="w-full">
      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Vista previa"
            className="h-40 w-full rounded-xl object-cover"
          />
          {uploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-black/40">
              <div className="h-7 w-7 animate-spin rounded-full border-3 border-white border-t-transparent" />
              <span className="mt-2 text-xs font-semibold text-white">Subiendo...</span>
            </div>
          )}
          {!uploading && (
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Eliminar imagen"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          className="flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-crema-300 bg-crema-50 text-gray-500 transition hover:border-terracota-400 hover:bg-crema-100"
        >
          <ImageIcon size={32} className="text-crema-400" />
          <div className="text-center">
            <p className="text-sm font-semibold text-carbon">Haz clic o arrastra una imagen</p>
            <p className="text-xs text-gray-400">JPG, PNG o WebP · máx {maxSizeMB} MB</p>
          </div>
          <span className="mt-1 flex items-center gap-1 rounded-lg bg-terracota-500 px-3 py-1 text-xs font-bold text-white">
            <Upload size={12} /> Seleccionar
          </span>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={handleInputChange}
      />

      {validationError && (
        <p className="mt-1 text-xs text-red-600">{validationError}</p>
      )}
    </div>
  );
}
