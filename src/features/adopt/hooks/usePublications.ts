import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { publicationsApi } from '@/api/publications.api';
import { petsApi } from '@/api/pets.api';
import type { CreatePublicationPayload, CreatePetPayload } from '@/types/api';

export function useAdoptablePets() {
  return useQuery({
    queryKey: ['pets', 'adoptable'],
    queryFn: petsApi.getAdoptable,
  });
}

export function useAdoptablePetsEnriched() {
  return useQuery({
    queryKey: ['pets', 'adoptable', 'enriched'],
    queryFn: petsApi.getAdoptableEnriched,
  });
}

export function useOfferAdoption() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePetPayload) => petsApi.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['pets', 'adoptable'] });
    },
  });
}

export function useActivePublications() {
  return useQuery({
    queryKey: ['publications', 'active'],
    queryFn: publicationsApi.getActive,
  });
}

export function useMyPublications() {
  return useQuery({
    queryKey: ['publications', 'mine'],
    queryFn: publicationsApi.getMine,
  });
}

export function useCreatePublication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePublicationPayload) => publicationsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] });
    },
  });
}

export function useDeletePublication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => publicationsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] });
    },
  });
}
