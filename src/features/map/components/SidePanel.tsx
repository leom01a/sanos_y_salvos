import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Stethoscope } from 'lucide-react';
import type { GeoJsonFeature, GeoJsonFeatureCollection } from '@/types/api';
import type { Map as LeafletMap } from 'leaflet';

interface SidePanelProps {
  geoJson: GeoJsonFeatureCollection | undefined;
  showVets: boolean;
  showPets: boolean;
  filterTypes: string[];
  onToggleVets: () => void;
  onTogglePets: () => void;
  onToggleType: (type: string) => void;
  mapRef: React.MutableRefObject<LeafletMap | null>;
}

const PET_TYPES = ['DOG', 'CAT', 'OTHER'];
const typeLabel: Record<string, string> = { DOG: 'Perros', CAT: 'Gatos', OTHER: 'Otros' };
const typeEmoji: Record<string, string> = { DOG: '🐕', CAT: '🐈', OTHER: '🐾' };

function flyTo(map: LeafletMap | null, lat: number, lng: number) {
  map?.flyTo([lat, lng], 16, { duration: 1 });
}

export function SidePanel({
  geoJson,
  showVets,
  showPets,
  filterTypes,
  onToggleVets,
  onTogglePets,
  onToggleType,
  mapRef,
}: SidePanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  const vets = (geoJson?.features ?? []).filter((f) => f.properties['featureType'] === 'vet');
  const pets = (geoJson?.features ?? []).filter(
    (f) =>
      f.properties['featureType'] === 'pet' &&
      (filterTypes.length === 0 || filterTypes.includes(f.properties['type'] as string)),
  );

  return (
    <div
      className={`relative flex flex-shrink-0 flex-col overflow-hidden bg-white shadow-md transition-all duration-300 ${
        collapsed ? 'w-10' : 'w-80'
      }`}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? 'Expandir panel' : 'Colapsar panel'}
        className="absolute right-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-l-lg bg-terracota-500 text-white shadow"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {!collapsed && (
        <div className="flex flex-1 flex-col overflow-y-auto p-4">
          {/* Filters */}
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-gray-400">
            Filtros
          </h2>

          <div className="mb-4 flex flex-col gap-2">
            <Toggle label="Veterinarias" emoji="🏥" checked={showVets} onChange={onToggleVets} />
            <Toggle label="Mascotas perdidas" emoji="🐾" checked={showPets} onChange={onTogglePets} />
          </div>

          <p className="mb-2 text-xs font-bold text-gray-400">Tipo de mascota</p>
          <div className="mb-5 flex gap-2">
            {PET_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => onToggleType(t)}
                className={`flex-1 rounded-xl border py-1 text-xs font-bold transition ${
                  filterTypes.length === 0 || filterTypes.includes(t)
                    ? 'border-terracota-500 bg-terracota-50 text-terracota-600'
                    : 'border-gray-200 bg-white text-gray-400'
                }`}
              >
                {typeEmoji[t]} {typeLabel[t]}
              </button>
            ))}
          </div>

          {/* Lost pets list */}
          {showPets && (
            <>
              <h2 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-gray-400">
                Mascotas perdidas ({pets.length})
              </h2>
              <div className="mb-5 flex flex-col gap-2">
                {pets.length === 0 && (
                  <p className="text-xs text-gray-400">No hay mascotas perdidas visibles.</p>
                )}
                {pets.map((f) => (
                  <FeatureRow
                    key={String(f.properties['id'])}
                    feature={f}
                    icon={<MapPin size={14} className="text-terracota-500" />}
                    label={String(f.properties['name'])}
                    sub={`${typeEmoji[String(f.properties['type'])] ?? '🐾'} ${String(f.properties['type'])}`}
                    onClick={() =>
                      flyTo(
                        mapRef.current,
                        f.geometry.coordinates[1],
                        f.geometry.coordinates[0],
                      )
                    }
                  />
                ))}
              </div>
            </>
          )}

          {/* Vet list */}
          {showVets && (
            <>
              <h2 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-gray-400">
                Veterinarias ({vets.length})
              </h2>
              <div className="flex flex-col gap-2">
                {vets.length === 0 && (
                  <p className="text-xs text-gray-400">No hay veterinarias en este radio.</p>
                )}
                {vets.map((f) => (
                  <FeatureRow
                    key={String(f.properties['id'])}
                    feature={f}
                    icon={<Stethoscope size={14} className="text-verde-400" />}
                    label={String(f.properties['name'])}
                    sub={String(f.properties['address'])}
                    onClick={() =>
                      flyTo(
                        mapRef.current,
                        f.geometry.coordinates[1],
                        f.geometry.coordinates[0],
                      )
                    }
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Toggle({
  label,
  emoji,
  checked,
  onChange,
}: {
  label: string;
  emoji: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <div
        onClick={onChange}
        role="checkbox"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={(e) => e.key === ' ' && onChange()}
        className={`relative h-5 w-9 rounded-full transition ${checked ? 'bg-terracota-500' : 'bg-gray-200'}`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </div>
      <span className="text-sm font-semibold text-carbon">
        {emoji} {label}
      </span>
    </label>
  );
}

function FeatureRow({
  feature: _feature,
  icon,
  label,
  sub,
  onClick,
}: {
  feature: GeoJsonFeature;
  icon: React.ReactNode;
  label: string;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-start gap-2 rounded-xl p-2 text-left transition hover:bg-crema-100"
    >
      <span className="mt-0.5">{icon}</span>
      <div>
        <p className="text-sm font-bold text-carbon">{label}</p>
        <p className="text-xs text-gray-400">{sub}</p>
      </div>
    </button>
  );
}
