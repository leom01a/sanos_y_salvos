import { useQuery } from '@tanstack/react-query';
import { publicationsApi } from '@/api/publications.api';
import type { GeoJsonFeatureCollection, PetPublicationDto } from '@/types/api';

function publicationsToGeoJson(pubs: PetPublicationDto[]): GeoJsonFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: pubs.map((p) => ({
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
        contactInfo: p.contactInfo ?? '',
        breed: p.breed ?? '',
        createdAt: p.createdAt,
      },
    })),
  };
}

export function useActivePublications() {
  return useQuery<GeoJsonFeatureCollection>({
    queryKey: ['publications', 'active'],
    queryFn: async () => {
      const pubs = await publicationsApi.getActive();
      return publicationsToGeoJson(pubs);
    },
    enabled: false,
    staleTime: 60_000,
    retry: 1,
  });
}
