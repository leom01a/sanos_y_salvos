import { useQuery } from '@tanstack/react-query';
import { vetsApi } from '@/api/vets.api';
import type { GeoJsonFeatureCollection, VetDto } from '@/types/api';

function vetsToGeoJson(vets: VetDto[]): GeoJsonFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: vets.map((v) => ({
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: [v.longitude, v.latitude] as [number, number],
      },
      properties: {
        featureType: 'vet',
        id: v.id,
        name: v.name,
        address: v.address,
        phone: v.phone,
        imageUrl: v.imageUrl ?? '',
      },
    })),
  };
}

export function useAllVets(lat?: number, lng?: number, radius?: number) {
  return useQuery<GeoJsonFeatureCollection>({
    queryKey: ['vets', 'all', { lat, lng, radius }],
    queryFn: async () => {
      const vets =
        lat !== undefined && lng !== undefined
          ? await vetsApi.getNearby(lat, lng, radius ?? 10)
          : await vetsApi.getAll();
      return vetsToGeoJson(vets);
    },
    enabled: false,
    staleTime: 60_000,
    retry: 1,
  });
}
