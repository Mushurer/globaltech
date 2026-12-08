import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';

interface OfficeDefinition {
  id: string;
  name: string;
  streetLabel: string;
  searchQuery: string;
  role: string;
  hours: string;
  phone: string;
}

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface LatLngBoundsLiteral {
  north: number;
  south: number;
  east: number;
  west: number;
}

interface ResolvedOffice extends OfficeDefinition {
  position: LatLngLiteral;
  formattedAddress: string;
  displayName: string;
  viewport?: LatLngBoundsLiteral | null;
}

const HARARE_OFFICES: OfficeDefinition[] = [
  {
    id: 'workington',
    name: 'Workington Engineering Hub',
    streetLabel: '63 Douglas Road, Workington, Harare',
    searchQuery: '63 Douglas Road, Workington, Harare, Zimbabwe',
    role: 'Traffic Signal Integration, Street Solar Warehousing & Technical Desk',
    hours: 'Mon – Fri · 08:00 – 17:00 CAT',
    phone: '+263 712 421 953',
  },
  {
    id: 'bluffhill',
    name: 'Bluffhill Operations Office',
    streetLabel: 'Faber Road, Bluffhill, Harare',
    searchQuery: 'Faber Road, Bluffhill, Harare, Zimbabwe',
    role: 'Commercial PV Engineering, Project Management & Tender Advisory',
    hours: 'Mon – Fri · 08:00 – 17:00 CAT',
    phone: '+263 71 042 1953',
  },
];

const DEFAULT_WORLD_CENTER: LatLngLiteral = { lat: 22.54992, lng: 0 };

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded') ||
    text.includes('OverQuotaMapError')
  );
}

function OfficeMarker({
  office,
  isSelected,
  isInfoOpen,
  onSelect,
  onCloseInfo,
}: {
  office: ResolvedOffice;
  isSelected: boolean;
  isInfoOpen: boolean;
  onSelect: (id: string) => void;
  onCloseInfo: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={office.position}
        title={office.name}
        onClick={() => onSelect(office.id)}
      >
        <Pin
          background={isSelected ? '#15803D' : '#0F294A'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isInfoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onCloseInfo}>
          <div className="p-1 space-y-1.5 text-slate-900">
            <div className="font-display font-bold text-base leading-tight text-slate-900">
              {office.name}
            </div>
            <div className="text-xs font-medium text-slate-600">
              {office.formattedAddress}
            </div>
            <div className="text-[11px] text-slate-500">{office.hours}</div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                office.searchQuery
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline pt-0.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapController({
  offices,
  selectedId,
  onResolved,
  onError,
}: {
  offices: ResolvedOffice[];
  selectedId: string | 'all';
  onResolved: (resolved: ResolvedOffice[]) => void;
  onError: (msg: string | null) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');

  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);
  onResolvedRef.current = onResolved;
  onErrorRef.current = onError;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = HARARE_OFFICES.map((o) => o.searchQuery).join('|');
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const results = await Promise.all(
          HARARE_OFFICES.map(async (office) => {
            const { places } = await placesLib.Place.searchByText({
              textQuery: office.searchQuery,
              fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
              maxResultCount: 1,
              region: 'zw',
            });
            const place = places?.[0];
            if (!place?.location) return null;

            const lat =
              typeof place.location.lat === 'function'
                ? place.location.lat()
                : (place.location as unknown as LatLngLiteral).lat;
            const lng =
              typeof place.location.lng === 'function'
                ? place.location.lng()
                : (place.location as unknown as LatLngLiteral).lng;

            const resolved: ResolvedOffice = {
              ...office,
              position: { lat, lng },
              formattedAddress: place.formattedAddress || office.streetLabel,
              displayName: place.displayName || office.name,
              viewport: place.viewport ? place.viewport.toJSON() : null,
            };
            return resolved;
          })
        );

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const validOffices = results.filter((r): r is ResolvedOffice => r !== null);
        onResolvedRef.current(validOffices);
        onErrorRef.current(null);
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current('Unable to load Harare office coordinates. Please check your network or API quota.');
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== requestKey) {
      inFlightRef.current = { key: requestKey, promise: runLookup() };
    } else {
      void inFlightRef.current.promise;
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  useEffect(() => {
    if (!map || !coreLib || offices.length === 0) return;

    if (selectedId === 'all') {
      if (offices.length === 1) {
        map.setCenter(offices[0].position);
        map.setZoom(14);
        return;
      }
      const bounds = new coreLib.LatLngBounds();
      offices.forEach((office) => bounds.extend(office.position));
      map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
      return;
    }

    const match = offices.find((o) => o.id === selectedId);
    if (!match) return;
    if (match.viewport) {
      map.fitBounds(match.viewport);
    } else {
      map.panTo(match.position);
      map.setZoom(15);
    }
  }, [map, coreLib, offices, selectedId]);

  return null;
}

function OfficeLocationMapCanvas({
  resolvedOffices,
  selectedId,
  activeInfoId,
  lookupError,
  onResolved,
  onError,
  onSelectOffice,
  onCloseInfo,
}: {
  resolvedOffices: ResolvedOffice[];
  selectedId: string | 'all';
  activeInfoId: string | null;
  lookupError: string | null;
  onResolved: (resolved: ResolvedOffice[]) => void;
  onError: (msg: string | null) => void;
  onSelectOffice: (id: string) => void;
  onCloseInfo: () => void;
}) {
  const isLoaded = useApiIsLoaded();
  const status = useApiLoadingStatus();

  const mapHasError =
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE ||
    Boolean(lookupError);

  if (mapHasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3 bg-[#F8FAFC]">
        <MapPin className="w-8 h-8 text-slate-500" />
        <p className="text-sm font-bold text-slate-700">
          {lookupError || 'Unable to load interactive map. Please check your network or API quota.'}
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=63+Douglas+Road,+Workington,+Harare,+Zimbabwe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-sm"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <>
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100/80 text-xs font-semibold text-slate-600">
          Loading Harare location map...
        </div>
      )}
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={DEFAULT_WORLD_CENTER}
        defaultZoom={2}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        <MapController
          offices={resolvedOffices}
          selectedId={selectedId}
          onResolved={onResolved}
          onError={onError}
        />
        {resolvedOffices.map((office) => (
          <OfficeMarker
            key={office.id}
            office={office}
            isSelected={selectedId === office.id}
            isInfoOpen={activeInfoId === office.id}
            onSelect={onSelectOffice}
            onCloseInfo={onCloseInfo}
          />
        ))}
      </GoogleMap>
    </>
  );
}

export function OfficeLocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [resolvedOffices, setResolvedOffices] = useState<ResolvedOffice[]>([]);
  const [selectedId, setSelectedId] = useState<string | 'all'>('all');
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleSelectOffice = useCallback((id: string) => {
    setSelectedId(id);
    setActiveInfoId(id);
  }, []);

  const handleShowAll = useCallback(() => {
    setSelectedId('all');
    setActiveInfoId(null);
  }, []);

  const handleCloseInfo = useCallback(() => {
    setActiveInfoId(null);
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
                  ? 'bg-[#15803D] text-white border-[#15803D]'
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
                    ? 'bg-[#15803D] text-white border-[#15803D]'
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
              const resolved = resolvedOffices.find((r) => r.id === office.id);
              const isSelected = selectedId === office.id;

              return (
                <div
                  key={office.id}
                  className={`p-5 border transition-colors flex-1 flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-[#15803D] shadow-sm'
                      : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-display font-bold tracking-tight text-slate-900">
                        {office.name}
                      </h3>
                      <MapPin className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                    </div>
                    <p className="text-sm font-bold text-slate-600">
                      {resolved?.formattedAddress || office.streetLabel}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {office.role}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-200/80 text-xs text-slate-600">
                    <div className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#15803D] transition-colors font-medium"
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Focus on Map</span>
                      </button>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          office.searchQuery
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                      >
                        <span>Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-8">
            <div className="relative w-full h-[360px] sm:h-[420px] border border-slate-200 bg-slate-100 overflow-hidden">
              {!apiKey ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-[#F8FAFC]">
                  <MapPin className="w-8 h-8 text-slate-500" />
                  <p className="text-sm font-bold text-slate-700">
                    Google Maps API key is not configured.
                  </p>
                  <p className="text-xs text-slate-600 max-w-md">
                    63 Douglas Road, Workington &amp; Faber Road, Bluffhill, Harare, Zimbabwe.
                  </p>
                </div>
              ) : (
                <OfficeLocationMapCanvas
                  resolvedOffices={resolvedOffices}
                  selectedId={selectedId}
                  activeInfoId={activeInfoId}
                  lookupError={lookupError}
                  onResolved={setResolvedOffices}
                  onError={setLookupError}
                  onSelectOffice={handleSelectOffice}
                  onCloseInfo={handleCloseInfo}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
