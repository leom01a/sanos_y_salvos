import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { dashboardApi } from '@/api/dashboard.api';
import type { GeoJsonFeatureCollection } from '@/types/api';

export function useDashboard(lat?: number, lng?: number, radius?: number) {
  return useQuery<GeoJsonFeatureCollection>({
    queryKey: ['dashboard', { lat, lng, radius }],
    queryFn: () => dashboardApi.getGeoJson(lat, lng, radius),
    placeholderData: keepPreviousData,
  });
}
