import type { ProblemDetails } from '@/types/api';
import { AxiosError } from 'axios';

export function parseProblemDetails(error: unknown): { title: string; detail: string } {
  if (error instanceof AxiosError) {
    const data = error.response?.data as Partial<ProblemDetails> | undefined;
    if (data) {
      return {
        title: data.title ?? 'Error',
        detail: data.detail ?? error.message,
      };
    }
    return { title: 'Error de red', detail: error.message };
  }
  if (error instanceof Error) {
    return { title: 'Error', detail: error.message };
  }
  return { title: 'Error desconocido', detail: 'Intenta nuevamente.' };
}
