import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { vetRequestApi, type VetRequestPayload } from '@/api/vetRequest.api';

export function useAllVetRequests() {
  return useQuery({ queryKey: ['vetRequest', 'all'], queryFn: vetRequestApi.getAll });
}

export function useApproveVetRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => vetRequestApi.approve(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['vetRequest'] }),
  });
}

export function useRejectVetRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => vetRequestApi.reject(id, notes),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['vetRequest'] }),
  });
}

export function useMyVetRequest() {
  return useQuery({
    queryKey: ['vetRequest', 'my'],
    queryFn: vetRequestApi.getMy,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response?.status === 404) return false;
      return failureCount < 2;
    },
  });
}

export function useCreateVetRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: VetRequestPayload) => vetRequestApi.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['vetRequest'] });
    },
  });
}
