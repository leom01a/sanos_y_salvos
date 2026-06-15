import { apiClient } from './client';
import type { CreatePublicationPayload, PetPublicationDto } from '@/types/api';

const BASE = '/pets/publications';

export const publicationsApi = {
  getActive: async (): Promise<PetPublicationDto[]> => {
    const { data } = await apiClient.get<PetPublicationDto[]>(`${BASE}/active`);
    return data;
  },

  getMine: async (): Promise<PetPublicationDto[]> => {
    const { data } = await apiClient.get<PetPublicationDto[]>(`${BASE}/me`);
    return data;
  },

  create: async (payload: CreatePublicationPayload): Promise<PetPublicationDto> => {
    const { data } = await apiClient.post<PetPublicationDto>(BASE, payload);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await apiClient.delete(`${BASE}/${id}`);
  },
};
