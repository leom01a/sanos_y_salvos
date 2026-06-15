import { useQuery } from '@tanstack/react-query';
import { petsApi } from '@/api/pets.api';
import type { GeoJsonFeatureCollection, PetDto } from '@/types/api';

function petsToGeoJson(pets: PetDto[]): GeoJsonFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: pets.map((p) => ({
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: [p.longitude, p.latitude] as [number, number],
      },
      properties: {
        featureType: 'pet',
        id: p.id,
        name: p.name,
        type: p.type,
        description: p.description ?? '',
        imageUrl: p.imageUrl ?? '',
      },
    })),
  };
}

export function useLostPets() {
  return useQuery<GeoJsonFeatureCollection>({
    queryKey: ['pets', 'lost'],
    queryFn: async () => {
      const pets = await petsApi.getLost();
      return petsToGeoJson(pets);
    },
    enabled: false,
    staleTime: 60_000,
    retry: 1,
  });
}
