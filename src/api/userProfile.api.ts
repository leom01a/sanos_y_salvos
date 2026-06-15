import { apiClient } from './client';

const BASE = '/profile';

export interface UserProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  address?: string;
  phoneNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserProfilePayload {
  firstName: string;
  lastName: string;
  address?: string;
  phoneNumber?: string;
}

export interface UpdateUserProfilePayload {
  firstName?: string;
  lastName?: string;
  address?: string;
  phoneNumber?: string;
}

export const userProfileApi = {
  get: async (): Promise<UserProfile> => {
    const { data } = await apiClient.get<UserProfile>(`${BASE}/me`);
    return data;
  },
  create: async (payload: CreateUserProfilePayload): Promise<UserProfile> => {
    const { data } = await apiClient.post<UserProfile>(`${BASE}/me`, payload);
    return data;
  },
  update: async (payload: UpdateUserProfilePayload): Promise<UserProfile> => {
    const { data } = await apiClient.patch<UserProfile>(`${BASE}/me`, payload);
    return data;
  },
};
