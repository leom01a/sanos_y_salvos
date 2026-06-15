import { apiClient } from './client';

export type VetRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface VetRequestPayload {
  clinicName: string;
  address?: string;
  phone?: string;
  rutClinica?: string;
}

export interface VetRequest {
  id: string;
  userId: string;
  clinicName: string;
  address?: string;
  phone?: string;
  rutClinica?: string;
  status: VetRequestStatus;
  notes?: string;
  createdAt: string;
}

export const vetRequestApi = {
  create: async (payload: VetRequestPayload): Promise<VetRequest> => {
    const { data } = await apiClient.post<VetRequest>('/auth/vet-requests', payload);
    return data;
  },
  getMy: async (): Promise<VetRequest> => {
    const { data } = await apiClient.get<VetRequest>('/auth/vet-requests/my');
    return data;
  },
  getAll: async (): Promise<VetRequest[]> => {
    const { data } = await apiClient.get<VetRequest[]>('/auth/vet-requests');
    return data;
  },
  approve: async (id: string): Promise<VetRequest> => {
    const { data } = await apiClient.patch<VetRequest>(`/auth/vet-requests/${id}/approve`);
    return data;
  },
  reject: async (id: string, notes?: string): Promise<VetRequest> => {
    const { data } = await apiClient.patch<VetRequest>(`/auth/vet-requests/${id}/reject`, { notes });
    return data;
  },
};
