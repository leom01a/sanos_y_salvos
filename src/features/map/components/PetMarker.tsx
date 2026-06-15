import { GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import type { GeoJsonFeatureCollection, GeoJsonFeature } from '@/types/api';
import type { Layer } from 'leaflet';

const petTypeEmoji: Record<string, string> = {
  DOG: '🐕',
  CAT: '🐈',
  OTHER: '🐾',
};

// Color de borde por tipo — mismo esquema que los chips de filtro activos
const petTypeBorder: Record<string, string> = {
  DOG: '#C8553D',
  CAT: '#5C8D89',
  OTHER: '#c4982f',
};

function makePetIcon(type: string) {
  const emoji = petTypeEmoji[type] ?? '🐾';
  const border = petTypeBorder[type] ?? '#C8553D';
  return L.divIcon({
    html: `
      <div style="
        position:relative;
        display:flex;
        flex-direction:column;
        align-items:center;
      ">
        <div style="
          background:white;
          width:38px;
          height:38px;
          border-radius:50%;
          border:3px solid ${border};
          box-shadow:0 2px 8px rgba(0,0,0,0.22);
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:20px;
          line-height:1;
        ">${emoji}</div>
        <div style="
          width:0;
          height:0;
          border-left:6px solid transparent;
          border-right:6px solid transparent;
          border-top:8px solid ${border};
          margin-top:-1px;
        "></div>
      </div>`,
    iconSize: [38, 50],
    iconAnchor: [19, 50],
    popupAnchor: [0, -54],
    className: '',
  });
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-CL', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function buildPetPopup(props: Record<string, unknown>): string {
  const img = props['imageUrl']
    ? `<img src="${props['imageUrl'] as string}" alt="${props['name'] as string}" style="width:100%;height:100px;object-fit:cover;border-radius:8px;margin-bottom:8px" />`
    : '';
  const type = (props['type'] as string) ?? 'OTHER';
  const emoji = petTypeEmoji[type] ?? '🐾';
  const breed = props['breed'] ? `<p style="font-size:11px;color:#6B7280;margin:2px 0">🐾 ${props['breed'] as string}</p>` : '';
  const createdAt = props['createdAt']
    ? `<p style="font-size:10px;color:#9CA3AF;margin:6px 0 0;border-top:1px solid #F3F4F6;padding-top:6px">🕒 Reportado el ${formatDate(props['createdAt'] as string)}</p>`
    : '';
  return `
    <div style="font-family:Nunito,sans-serif;max-width:220px">
      ${img}
      <p style="font-weight:800;font-size:15px;margin:0 0 4px">${emoji} ${props['name'] as string}</p>
      <p style="font-size:11px;color:#C8553D;font-weight:700;margin:2px 0">⚠️ Mascota perdida</p>
      ${breed}
      ${props['description'] ? `<p style="font-size:12px;color:#555;margin:4px 0;white-space:pre-wrap">${props['description'] as string}</p>` : ''}
      ${props['contactInfo'] ? `<p style="font-size:11px;color:#374151;margin:4px 0">📞 ${props['contactInfo'] as string}</p>` : ''}
      ${createdAt}
    </div>`;
}

export function PetLayer({ data }: { data: GeoJsonFeatureCollection }) {
  return (
    <GeoJSON
      key={JSON.stringify(data)}
      data={data}
      pointToLayer={(feature: GeoJsonFeature, latlng) =>
        L.marker(latlng, { icon: makePetIcon((feature.properties['type'] as string) ?? 'OTHER') })
      }
      onEachFeature={(feature: GeoJsonFeature, layer: Layer) => {
        layer.bindPopup(buildPetPopup(feature.properties));
      }}
    />
  );
}
