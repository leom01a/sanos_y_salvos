import { supabasePets, supabaseVets } from './clients';
import type { BucketName } from './types';

const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

function validate(file: File): void {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error(`Tipo de archivo no permitido. Usa JPG, PNG o WebP.`);
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error(`La imagen no puede superar 5 MB.`);
  }
}

function buildFilename(file: File, ownerId: string): string {
  const ext = file.name.split('.').pop() ?? 'jpg';
  const timestamp = Date.now();
  const random = Math.random().toString(36).slice(2, 8);
  return `${ownerId}_${timestamp}_${random}.${ext}`;
}

export async function uploadPetImage(file: File, ownerId: string): Promise<string> {
  validate(file);
  const filename = buildFilename(file, ownerId);

  const { error } = await supabasePets.storage
    .from('pets')
    .upload(filename, file, { cacheControl: '3600', upsert: false, contentType: file.type });

  if (error) {
    throw new Error(`Error al subir imagen de mascota: ${error.message}`);
  }

  const { data } = supabasePets.storage.from('pets').getPublicUrl(filename);
  return data.publicUrl;
}

export async function uploadVetImage(file: File, ownerId: string): Promise<string> {
  validate(file);
  const filename = buildFilename(file, ownerId);

  const { error } = await supabaseVets.storage
    .from('vets')
    .upload(filename, file, { cacheControl: '3600', upsert: false, contentType: file.type });

  if (error) {
    throw new Error(`Error al subir imagen de veterinaria: ${error.message}`);
  }

  const { data } = supabaseVets.storage.from('vets').getPublicUrl(filename);
  return data.publicUrl;
}

export function validateImageFile(file: File): string | null {
  try {
    validate(file);
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : 'Error de validación';
  }
}

export type { BucketName };
