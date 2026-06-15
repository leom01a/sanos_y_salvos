import { apiClient } from './client';
import type { AuthResponse, LoginPayload, MeResponse, RegisterPayload } from '@/types/api';

const BASE = '/auth';

export const authApi = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(`${BASE}/register`, payload);
    return data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(`${BASE}/login`, payload);
    return data;
  },

  me: async (): Promise<MeResponse> => {
    const { data } = await apiClient.get<MeResponse>(`${BASE}/me`);
    return data;
  },

  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(`${BASE}/refresh`, { refreshToken });
    return data;
  },
};
