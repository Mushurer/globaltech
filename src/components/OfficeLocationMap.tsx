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
    hours: 'Mon to Fri · 08:00 to 17:00 CAT',
    phone: '+263 712 421 953',
  },
  {
    id: 'bluffhill',
    name: 'Bluffhill Operations Office',
    streetLabel: 'Faber Road, Bluffhill, Harare',
    lat: -17.7819,
    lng: 30.9996,
    role: 'Commercial PV Engineering, Project Management & Tender Advisory',
    hours: 'Mon to Fri · 08:00 to 17:00 CAT',
    phone: '+263 71 042 1953',
  },
];

function createOfficePinIcon(isSelected: boolean): L.DivIcon {
  const bg = isSelected ? '#0A5C43' : '#084A36';
  const size = isSelected ? 34 : 28;
  const ring = isSelected ? '0 0 0 5px rgba(147, 149, 152, 0.45)' : '0 3px 10px rgba(10, 92, 67, 0.35)';

  return L.divIcon({
    className: 'custom-harare-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
    html: `
      <div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:#FFFFFF;border:2.5px solid #FFFFFF;box-shadow:${ring};display:flex;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-weight:800;font-size:${isSelected ? 11 : 10}px;cursor:pointer;">
        GS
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
        `<div style="min-width:200px;font-family:'DM Sans',sans-serif;line-height:1.4;">
          <div style="font-family:'Montserrat',sans-serif;font-weight:700;font-size:14px;color:#0A5C43;margin-bottom:4px;">${office.name}</div>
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
      className="bg-white py-14 sm:py-20 border-t border-slate-200/70"
      aria-label="Global Suntech Harare Location Map"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#55575A] tracking-wide">
              Harare, Zimbabwe · Engineering &amp; Logistics
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
              Office Locations &amp; Site Access
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Visit our Workington integration hub or Bluffhill engineering offices for technical consultations, tender briefings, and hardware dispatch.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={handleShowAll}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-[#0A5C43] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0A5C43]'
              }`}
            >
              All Harare Offices
            </button>
            {HARARE_OFFICES.map((office) => (
              <button
                key={office.id}
                type="button"
                onClick={() => handleSelectOffice(office.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedId === office.id
                    ? 'bg-[#0A5C43] text-white shadow-xs'
                    : 'text-slate-700 hover:text-[#0A5C43]'
                }`}
              >
                {office.id === 'workington' ? 'Workington Hub' : 'Bluffhill Office'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-4">
            {HARARE_OFFICES.map((office) => {
              const isSelected = selectedId === office.id;

              return (
                <div
                  key={office.id}
                  className={`rounded-xl p-5 border transition-all flex-1 flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-[#0A5C43] shadow-sm'
                      : 'bg-[#F4F7F6] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0A5C43]">
                        {office.name}
                      </h3>
                      <MapPin className="w-5 h-5 text-[#0A5C43] shrink-0 mt-0.5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C43] hover:text-[#0D7354] cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Focus on Map</span>
                      </button>

                      <a
                        href={getOsmDirectionsUrl(office)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0A5C43]"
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

          <div className="lg:col-span-8">
            <div className="relative isolate z-0 w-full h-[360px] sm:h-[420px] rounded-xl border border-slate-200 bg-slate-100 overflow-hidden shadow-xs">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
