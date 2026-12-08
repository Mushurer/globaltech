import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';

interface OfficeDefinition {
  id: string;
  name: string;
  streetLabel: string;
  lat: number;
  lng: number;
  role: string;
  hours: string;
  phone: string;
}

const HARARE_OFFICES: OfficeDefinition[] = [
  {
    id: 'workington',
    name: 'Workington Engineering Hub',
    streetLabel: '63 Douglas Road, Workington, Harare',
    lat: -17.8562,
    lng: 31.0218,
    role: 'Traffic Signal Integration, Street Solar Warehousing & Technical Desk',
    hours: 'Mon – Fri · 08:00 – 17:00 CAT',
    phone: '+263 712 421 953',
  },
  {
    id: 'bluffhill',
    name: 'Bluffhill Operations Office',
    streetLabel: 'Faber Road, Bluffhill, Harare',
    lat: -17.7819,
    lng: 30.9996,
    role: 'Commercial PV Engineering, Project Management & Tender Advisory',
    hours: 'Mon – Fri · 08:00 – 17:00 CAT',
    phone: '+263 71 042 1953',
  },
];

function createOfficePinIcon(isSelected: boolean): L.DivIcon {
  const fill = isSelected ? '#0A5C43' : '#0F294A';
  const size = isSelected ? 36 : 30;

  return L.divIcon({
    className: 'custom-harare-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
    html: `
      <div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 6px rgba(15,23,42,0.35));">
        <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="#FFFFFF" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" fill="#FFFFFF" stroke="none" />
        </svg>
      </div>
    `,
  });
}

function getOsmDirectionsUrl(office: OfficeDefinition): string {
  return `https://www.openstreetmap.org/?mlat=${office.lat}&mlon=${office.lng}#map=16/${office.lat}/${office.lng}`;
}

export function OfficeLocationMap() {
  const [selectedId, setSelectedId] = useState<string | 'all'>('all');
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [-17.819, 31.0107],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = L.latLngBounds(HARARE_OFFICES.map((o) => [o.lat, o.lng] as [number, number]));

    HARARE_OFFICES.forEach((office) => {
      const marker = L.marker([office.lat, office.lng], {
        icon: createOfficePinIcon(false),
        title: office.name,
      }).addTo(map);

      marker.bindPopup(
        `<div style="min-width:200px;font-family:Plus Jakarta Sans,sans-serif;line-height:1.4;">
          <div style="font-weight:700;font-size:14px;color:#0f172a;margin-bottom:4px;">${office.name}</div>
          <div style="font-size:12px;color:#475569;margin-bottom:4px;">${office.streetLabel}</div>
          <div style="font-size:11px;color:#64748b;margin-bottom:6px;">${office.hours}</div>
          <a href="${getOsmDirectionsUrl(office)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:600;color:#0A5C43;text-decoration:none;">View on OpenStreetMap &rarr;</a>
        </div>`
      );

      marker.on('click', () => {
        setSelectedId(office.id);
      });

      markersRef.current[office.id] = marker;
    });

    map.fitBounds(bounds, { padding: [52, 52] });
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    HARARE_OFFICES.forEach((office) => {
      const marker = markersRef.current[office.id];
      if (!marker) return;
      marker.setIcon(createOfficePinIcon(selectedId === office.id));
    });

    if (selectedId === 'all') {
      const bounds = L.latLngBounds(HARARE_OFFICES.map((o) => [o.lat, o.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [52, 52], animate: true });
      map.closePopup();
      return;
    }

    const match = HARARE_OFFICES.find((o) => o.id === selectedId);
    if (!match) return;

    map.flyTo([match.lat, match.lng], 15, { duration: 0.6 });
    const marker = markersRef.current[match.id];
    if (marker) {
      marker.openPopup();
    }
  }, [selectedId]);

  const handleSelectOffice = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleShowAll = useCallback(() => {
    setSelectedId('all');
  }, []);

  return (
    <section
      id="location-map"
      className="bg-white py-14 sm:py-16 border-t border-slate-200"
      aria-label="Global Suntech Harare Location Map"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
              Harare, Zimbabwe · Engineering &amp; Logistics
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900">
              Office Locations &amp; Site Access
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Visit our Workington integration hub or Bluffhill engineering offices for technical consultations, tender briefings, and hardware dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShowAll}
              className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-[#0A5C43] text-white border-[#0A5C43]'
                  : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              All Harare Offices
            </button>
            {HARARE_OFFICES.map((office) => (
              <button
                key={office.id}
                type="button"
                onClick={() => handleSelectOffice(office.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                  selectedId === office.id
                    ? 'bg-[#0A5C43] text-white border-[#0A5C43]'
                    : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {office.id === 'workington' ? '63 Douglas Rd, Workington' : 'Faber Rd, Bluffhill'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Office Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {HARARE_OFFICES.map((office) => {
              const isSelected = selectedId === office.id;

              return (
                <div
                  key={office.id}
                  className={`p-5 border transition-colors flex-1 flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-[#0A5C43] shadow-sm'
                      : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-display font-bold tracking-tight text-slate-900">
                        {office.name}
                      </h3>
                      <MapPin className="w-5 h-5 text-[#0A5C43] shrink-0 mt-0.5" />
                    </div>
                    <p className="text-sm font-bold text-slate-600">
                      {office.streetLabel}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {office.role}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-200/80 text-xs text-slate-600">
                    <div className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-[#0A5C43] shrink-0" />
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#0A5C43] transition-colors font-medium"
                      >
                        {office.phone}
                      </a>
                      <span aria-hidden="true">·</span>
                      <span>{office.hours}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSelectOffice(office.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C43] hover:text-[#084A36] cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Focus on Map</span>
                      </button>

                      <a
                        href={getOsmDirectionsUrl(office)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                      >
                        <span>Open Map</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive OpenStreetMap (Free, Zero API Key) */}
          <div className="lg:col-span-8">
            <div className="relative isolate z-0 w-full h-[360px] sm:h-[420px] border border-slate-200 bg-slate-100 overflow-hidden">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
