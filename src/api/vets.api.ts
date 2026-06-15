import { apiClient } from './client';
import type { CreateVetPayload, UpdateVetPayload, VetDto } from '@/types/api';

const BASE = '/vets';

export const vetsApi = {
  getAll: async (): Promise<VetDto[]> => {
    const { data } = await apiClient.get<VetDto[]>(BASE);
    return data;
  },

  getById: async (id: number): Promise<VetDto> => {
    const { data } = await apiClient.get<VetDto>(`${BASE}/${id}`);
    return data;
  },

  getNearby: async (lat: number, lng: number, radius: number): Promise<VetDto[]> => {
    const { data } = await apiClient.get<VetDto[]>(`${BASE}/nearby`, {
      params: { lat, lng, radius },
    });
    return data;
  },

  create: async (payload: CreateVetPayload): Promise<VetDto> => {
    const { data } = await apiClient.post<VetDto>(BASE, payload);
    return data;
  },

  getMy: async (): Promise<VetDto> => {
    const { data } = await apiClient.get<VetDto>(`${BASE}/my`);
    return data;
  },

  updateMy: async (payload: UpdateVetPayload): Promise<VetDto> => {
    const { data } = await apiClient.patch<VetDto>(`${BASE}/my`, payload);
    return data;
  },
};
