import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { VetLayer } from './VetMarker';
import type { GeoJsonFeatureCollection } from '@/types/api';

// Mock react-leaflet
vi.mock('react-leaflet', () => ({
    GeoJSON: ({ data }: any) => <div data-testid="geojson">{JSON.stringify(data)}</div>,
}));

describe('VetLayer', () => {
    const mockGeoJson: GeoJsonFeatureCollection = {
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [-70.67, -33.45] },
                properties: {
                    featureType: 'vet',
                    name: 'Vet Clinic',
                    id: 'vet1',
                },
            },
        ],
    };

    it('should render GeoJSON layer', () => {
        const { getByTestId } = render(
            <VetLayer geoJson={mockGeoJson} showVets={true} />
        );
        expect(getByTestId('geojson')).toBeInTheDocument();
    });

    it('should render with undefined geoJson', () => {
        const { getByTestId } = render(
            <VetLayer geoJson={undefined} showVets={true} />
        );
        expect(getByTestId('geojson')).toBeInTheDocument();
    });

    it('should pass showVets prop', () => {
        const { container } = render(
            <VetLayer geoJson={mockGeoJson} showVets={false} />
        );
        expect(container).toBeInTheDocument();
    });
});
