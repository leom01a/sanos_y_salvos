import { useMemo, useRef, useState, useEffect } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { AppHeader } from '@/components/Layout/AppHeader';
import { MapView } from './components/MapView';
import { SidePanel } from './components/SidePanel';
import { ReportLostFab } from './components/ReportLostFab';
import { ReportLostModal } from './components/ReportLostModal';
import { useDashboard } from './hooks/useDashboard';
import { useActivePublications } from './hooks/useActivePublications';
import { useAllVets } from './hooks/useAllVets';
import { useReportMode } from './hooks/useReportMode';
import type { GeoJsonFeatureCollection } from '@/types/api';
import { AlertCircle, RefreshCw, Navigation, Loader2 } from 'lucide-react';

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

const ALL_TYPES = ['DOG', 'CAT', 'OTHER'];

export function MapPage() {
  const mapRef = useRef<LeafletMap | null>(null);
  const [showVets, setShowVets] = useState(true);
  const [showPets, setShowPets] = useState(true);
  const [filterTypes, setFilterTypes] = useState<string[]>([]);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [radius, setRadius] = useState(10);
  const [locating, setLocating] = useState(false);

  // Radio con debounce de 400ms para no disparar refetch en cada tick del slider
  const [debouncedRadius, setDebouncedRadius] = useState(radius);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedRadius(radius), 400);
    return () => clearTimeout(t);
  }, [radius]);

  // Siempre filtra por radio cuando hay GPS disponible
  const filterLat = userPos?.lat;
  const filterLng = userPos?.lng;
  const filterRadius = userPos ? debouncedRadius : undefined;

  const { data: geoJson, isLoading, isError, refetch } = useDashboard(filterLat, filterLng, filterRadius);
  const { data: lostPetsGeoJson, isFetching: isSearchingLost, refetch: fetchLostPets } = useActivePublications();
  const { data: allVetsGeoJson, isFetching: isSearchingVets, refetch: fetchAllVets } = useAllVets(
    filterLat,
    filterLng,
    filterRadius,
  );
  const { isSelecting, isReporting, coords, startSelecting, cancelSelecting, selectCoords, closeModal } =
    useReportMode();

  // Solicita permiso de ubicación al cargar el mapa
  useEffect(() => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 },
    );
  }, []);

  const displayGeoJson = useMemo((): GeoJsonFeatureCollection => {
    const vetFeatures = allVetsGeoJson
      ? allVetsGeoJson.features
      : (geoJson?.features ?? []).filter((f) => f.properties['featureType'] === 'vet');
    const petFeatures = lostPetsGeoJson
      ? lostPetsGeoJson.features
      : (geoJson?.features ?? []).filter((f) => f.properties['featureType'] === 'pet');

    const allFeatures = [...vetFeatures, ...petFeatures];

    // Filtro client-side aplicado siempre que haya GPS (red de seguridad para useActivePublications)
    const filtered = userPos
      ? allFeatures.filter((f) => {
          const [lng, lat] = f.geometry.coordinates;
          return haversineKm(userPos.lat, userPos.lng, lat, lng) <= radius;
        })
      : allFeatures;

    return { type: 'FeatureCollection', features: filtered };
  }, [geoJson, lostPetsGeoJson, allVetsGeoJson, userPos, radius]);

  const handleToggleType = (type: string) => {
    setFilterTypes((prev) => {
      if (prev.length === 0) {
        return ALL_TYPES.filter((t) => t !== type);
      }
      if (prev.includes(type)) {
        const next = prev.filter((t) => t !== type);
        return next.length === ALL_TYPES.length ? [] : next;
      }
      const next = [...prev, type];
      return next.length === ALL_TYPES.length ? [] : next;
    });
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <AppHeader />

      {isError && (
        <div className="flex items-center justify-between bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
          <span className="flex items-center gap-2">
            <AlertCircle size={15} /> Error al cargar el mapa. Verifica tu conexión.
          </span>
          <button
            onClick={() => void refetch()}
            className="flex items-center gap-1 underline hover:no-underline"
          >
            <RefreshCw size={13} /> Reintentar
          </button>
        </div>
      )}

      <div className="relative flex flex-1 overflow-hidden">
        <SidePanel
          geoJson={displayGeoJson}
          showVets={showVets}
          showPets={showPets}
          filterTypes={filterTypes}
          onToggleVets={() => setShowVets((v) => !v)}
          onTogglePets={() => setShowPets((v) => !v)}
          onToggleType={handleToggleType}
          mapRef={mapRef}
        />

        <div className="relative flex-1">
          {isLoading && (
            <div className="absolute inset-0 z-[999] flex items-center justify-center bg-crema-50/70">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
                <p className="text-sm font-semibold text-carbon">Cargando mapa...</p>
              </div>
            </div>
          )}

          <MapView
            geoJson={displayGeoJson}
            isSelecting={isSelecting}
            onMapClick={selectCoords}
            showVets={showVets}
            showPets={showPets}
            filterTypes={filterTypes}
            mapRef={mapRef}
            userPos={userPos}
            radius={radius}
            radiusActive={!!userPos}
          />

          {/* Panel de radio — siempre visible cuando hay GPS */}
          <div className="absolute right-3 top-3 z-[1000] flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 rounded-2xl bg-terracota-500 px-3 py-2 text-sm font-bold text-white shadow-lg">
              {locating ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Navigation size={15} />
              )}
              {locating ? 'Localizando...' : `${radius} km`}
            </div>

            {userPos && (
              <div className="rounded-2xl bg-white p-3 shadow-lg">
                <p className="mb-2 text-xs font-bold text-carbon">Radio de búsqueda</p>
                <input
                  type="range"
                  min={5}
                  max={20}
                  step={1}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-36 accent-terracota-500"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-400">
                  <span>5 km</span>
                  <span className="font-bold text-terracota-600">{radius} km</span>
                  <span>20 km</span>
                </div>
              </div>
            )}

            {!userPos && !locating && (
              <div className="rounded-2xl bg-white px-3 py-2 shadow-lg">
                <p className="text-xs text-amber-600">Activa la ubicación en tu navegador</p>
              </div>
            )}
          </div>

          <ReportLostFab
            isSelecting={isSelecting}
            onStart={startSelecting}
            onCancel={cancelSelecting}
            onSearchLost={() => void fetchLostPets()}
            isSearchingLost={isSearchingLost}
            onSearchVets={() => void fetchAllVets()}
            isSearchingVets={isSearchingVets}
          />
        </div>
      </div>

      {isReporting && coords && (
        <ReportLostModal lat={coords.lat} lng={coords.lng} onClose={closeModal} />
      )}
    </div>
  );
}
