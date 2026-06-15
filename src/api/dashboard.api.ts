import { apiClient } from './client';
import type { GeoJsonFeatureCollection } from '@/types/api';

interface DashboardApiResponse {
  vets: GeoJsonFeatureCollection;
  lostPets: GeoJsonFeatureCollection;
}

export const dashboardApi = {
  getGeoJson: async (lat?: number, lng?: number, radius?: number): Promise<GeoJsonFeatureCollection> => {
    const { data } = await apiClient.get<DashboardApiResponse>('/dashboard', {
      params: { lat, lng, radius },
    });

    const vetFeatures = data.vets?.features ?? [];
    const petFeatures = data.lostPets?.features ?? [];

    return {
      type: 'FeatureCollection',
      features: [...vetFeatures, ...petFeatures],
    };
  },
};
