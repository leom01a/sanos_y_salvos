import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { vetsApi } from '@/api/vets.api';
import type { CreateVetPayload, UpdateVetPayload } from '@/types/api';
import { useAuth } from '@/auth/useAuth';
import { ROLE_ADMIN, ROLE_REFUGIO } from '@/types/api';

export function useMyVet() {
  const { hasRole } = useAuth();
  return useQuery({
    queryKey: ['my-vet'],
    queryFn: vetsApi.getMy,
    enabled: hasRole(ROLE_REFUGIO) || hasRole(ROLE_ADMIN),
    retry: false,
  });
}

export function useCreateVet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateVetPayload) => vetsApi.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-vet'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useUpdateMyVet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateVetPayload) => vetsApi.updateMy(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-vet'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
