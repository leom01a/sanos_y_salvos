import { GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import type { GeoJsonFeatureCollection, GeoJsonFeature } from '@/types/api';
import type { Layer, LeafletMouseEvent } from 'leaflet';

const vetIcon = L.divIcon({
  html: `<div style="background:#5C8D89;width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25)">
    <span style="transform:rotate(45deg);display:block;text-align:center;line-height:26px;font-size:14px">🏥</span>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
  className: '',
});

function buildVetPopup(props: Record<string, unknown>): string {
  const img = props['imageUrl']
    ? `<img src="${props['imageUrl'] as string}" alt="${props['name'] as string}" style="width:100%;height:100px;object-fit:cover;border-radius:8px;margin-bottom:8px" />`
    : '';
  return `
    <div style="font-family:Nunito,sans-serif;max-width:220px">
      ${img}
      <p style="font-weight:800;font-size:15px;margin:0 0 4px">${props['name'] as string}</p>
      <p style="font-size:12px;color:#555;margin:2px 0">📍 ${props['address'] as string}</p>
      <p style="font-size:12px;color:#555;margin:2px 0">📞 ${props['phone'] as string}</p>
    </div>`;
}

export function VetLayer({ data }: { data: GeoJsonFeatureCollection }) {
  return (
    <GeoJSON
      key={JSON.stringify(data)}
      data={data}
      pointToLayer={(_feature, latlng) => L.marker(latlng, { icon: vetIcon })}
      onEachFeature={(feature: GeoJsonFeature, layer: Layer) => {
        layer.bindPopup(buildVetPopup(feature.properties));
        (layer as L.Marker).on('click', (_e: LeafletMouseEvent) => {
          (layer as L.Marker).openPopup();
        });
      }}
    />
  );
}
