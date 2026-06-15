import { MapContainer, TileLayer, useMapEvents, CircleMarker, Circle, Tooltip } from 'react-leaflet';
import { useRef, useEffect } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import type { GeoJsonFeatureCollection } from '@/types/api';
import { VetLayer } from './VetMarker';
import { PetLayer } from './PetMarker';

interface MapViewProps {
  geoJson: GeoJsonFeatureCollection | undefined;
  isSelecting: boolean;
  onMapClick: (lat: number, lng: number) => void;
  showVets: boolean;
  showPets: boolean;
  filterTypes: string[];
  flyToCoords?: [number, number] | null;
  mapRef?: React.MutableRefObject<LeafletMap | null>;
  userPos?: { lat: number; lng: number } | null;
  radius?: number;
  radiusActive?: boolean;
}

function ClickHandler({
  isSelecting,
  onMapClick,
}: {
  isSelecting: boolean;
  onMapClick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      if (isSelecting) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

function MapRefSetter({ mapRef }: { mapRef: React.MutableRefObject<LeafletMap | null> }) {
  const map = useMapEvents({});
  mapRef.current = map;
  return null;
}

function FlyToUser({ pos }: { pos: { lat: number; lng: number } }) {
  const map = useMapEvents({});
  useEffect(() => {
    map.flyTo([pos.lat, pos.lng], 13, { duration: 1.2 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos.lat, pos.lng]);
  return null;
}

export function MapView({
  geoJson,
  isSelecting,
  onMapClick,
  showVets,
  showPets,
  filterTypes,
  mapRef,
  userPos,
  radius,
  radiusActive,
}: MapViewProps) {
  const internalRef = useRef<LeafletMap | null>(null);
  const ref = mapRef ?? internalRef;

  const vetFeatures: GeoJsonFeatureCollection = {
    type: 'FeatureCollection',
    features: (geoJson?.features ?? []).filter((f) => f.properties['featureType'] === 'vet'),
  };

  const petFeatures: GeoJsonFeatureCollection = {
    type: 'FeatureCollection',
    features: (geoJson?.features ?? []).filter(
      (f) =>
        f.properties['featureType'] === 'pet' &&
        (filterTypes.length === 0 || filterTypes.includes(f.properties['type'] as string)),
    ),
  };

  return (
    <MapContainer
      center={[-33.45, -70.67]}
      zoom={12}
      style={{ height: '100%', width: '100%' }}
      className={isSelecting ? 'cursor-crosshair' : ''}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://www.hotosm.org">Humanitarian OpenStreetMap Team</a>'
      />
      <MapRefSetter mapRef={ref} />
      <ClickHandler isSelecting={isSelecting} onMapClick={onMapClick} />
      {showVets && <VetLayer data={vetFeatures} />}
      {showPets && <PetLayer data={petFeatures} />}

      {userPos && (
        <>
          <FlyToUser pos={userPos} />
          {radiusActive && radius && (
            <Circle
              center={[userPos.lat, userPos.lng]}
              radius={radius * 1000}
              pathOptions={{ color: '#C8553D', fillColor: '#C8553D', fillOpacity: 0.06, weight: 2 }}
            />
          )}
          <CircleMarker
            center={[userPos.lat, userPos.lng]}
            radius={10}
            pathOptions={{ color: 'white', fillColor: '#3B82F6', fillOpacity: 1, weight: 3 }}
          >
            <Tooltip permanent direction="top" offset={[0, -12]} className="text-xs font-bold">
              Tú
            </Tooltip>
          </CircleMarker>
        </>
      )}
    </MapContainer>
  );
}
