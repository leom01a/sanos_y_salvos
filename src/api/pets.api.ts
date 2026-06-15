import { apiClient } from './client';
import type { AdoptablePetEnriched, CreatePetPayload, PetDto, UpdatePetPayload } from '@/types/api';

const BASE = '/pets';

export const petsApi = {
  getLost: async (): Promise<PetDto[]> => {
    const { data } = await apiClient.get<PetDto[]>(`${BASE}/lost`);
    return data;
  },

  getAdoptable: async (): Promise<PetDto[]> => {
    const { data } = await apiClient.get<PetDto[]>(`${BASE}/adoptable`);
    return data;
  },

  getAdoptableEnriched: async (): Promise<AdoptablePetEnriched[]> => {
    const { data } = await apiClient.get<AdoptablePetEnriched[]>(`${BASE}/adoptable/enriched`);
    return data;
  },

  getMe: async (): Promise<PetDto[]> => {
    const { data } = await apiClient.get<PetDto[]>(`${BASE}/me`);
    return data;
  },

  getById: async (id: string): Promise<PetDto> => {
    const { data } = await apiClient.get<PetDto>(`${BASE}/${id}`);
    return data;
  },

  create: async (payload: CreatePetPayload): Promise<PetDto> => {
    const { data } = await apiClient.post<PetDto>(BASE, payload);
    return data;
  },

  update: async (id: string, payload: UpdatePetPayload): Promise<PetDto> => {
    const { data } = await apiClient.put<PetDto>(`${BASE}/${id}`, payload);
    return data;
  },

  markFound: async (id: string): Promise<PetDto> => {
    const { data } = await apiClient.put<PetDto>(`${BASE}/${id}/found`);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${BASE}/${id}`);
  },
};
