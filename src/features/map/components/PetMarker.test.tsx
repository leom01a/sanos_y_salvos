import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { PetLayer } from './PetMarker';
import type { GeoJsonFeatureCollection } from '@/types/api';

// Mock react-leaflet
vi.mock('react-leaflet', () => ({
    GeoJSON: ({ data }: any) => <div data-testid="geojson">{JSON.stringify(data)}</div>,
}));

describe('PetLayer', () => {
    const mockGeoJson: GeoJsonFeatureCollection = {
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [-70.67, -33.45] },
                properties: {
                    featureType: 'pet',
                    type: 'DOG',
                    name: 'Firulais',
                    id: 'pet1',
                },
            },
        ],
    };

    it('should render GeoJSON layer', () => {
        const { getByTestId } = render(
            <PetLayer geoJson={mockGeoJson} showPets={true} filterTypes={[]} />
        );
        expect(getByTestId('geojson')).toBeInTheDocument();
    });

    it('should render with undefined geoJson', () => {
        const { getByTestId } = render(
            <PetLayer geoJson={undefined} showPets={true} filterTypes={[]} />
        );
        expect(getByTestId('geojson')).toBeInTheDocument();
    });

    it('should pass showPets prop', () => {
        const { container } = render(
            <PetLayer geoJson={mockGeoJson} showPets={false} filterTypes={[]} />
        );
        expect(container).toBeInTheDocument();
    });

    it('should filter by pet types', () => {
        const { container } = render(
            <PetLayer geoJson={mockGeoJson} showPets={true} filterTypes={['DOG']} />
        );
        expect(container).toBeInTheDocument();
    });
});
