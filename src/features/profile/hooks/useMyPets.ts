import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { petsApi } from '@/api/pets.api';
import type { CreatePetPayload, UpdatePetPayload } from '@/types/api';

export function useMyPets() {
  return useQuery({
    queryKey: ['my-pets'],
    queryFn: petsApi.getMe,
  });
}

export function useCreatePet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePetPayload) => petsApi.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-pets'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useUpdatePet(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdatePetPayload) => petsApi.update(id, payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-pets'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useMarkFound(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => petsApi.markFound(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-pets'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useMarkLost(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => petsApi.update(id, { lost: true }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-pets'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useDeletePet(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => petsApi.delete(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['my-pets'] });
      void qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
