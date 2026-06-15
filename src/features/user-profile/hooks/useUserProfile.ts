import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import {
  userProfileApi,
  type CreateUserProfilePayload,
  type UpdateUserProfilePayload,
} from '@/api/userProfile.api';

export function useUserProfile() {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: userProfileApi.get,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response?.status === 404) return false;
      return failureCount < 2;
    },
  });
}

export function useCreateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateUserProfilePayload) => userProfileApi.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    },
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateUserProfilePayload) => userProfileApi.update(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    },
  });
}
