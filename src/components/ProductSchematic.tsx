import type { CatalogueProduct } from '../data/catalogue';

interface ProductSchematicProps {
  type: CatalogueProduct['schematicType'];
  className?: string;
}

export function ProductSchematic({ type, className = '' }: ProductSchematicProps) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#F8FAFC] border-b border-slate-200 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-industrial-grid opacity-80" aria-hidden="true" />
      <svg
        viewBox="0 0 320 200"
        className="relative z-10 w-full h-full max-w-[280px] p-4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Technical schematic for ${type}`}
      >
        {type === 'street-split' && (
          <g stroke="#15803D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <line x1="150" y1="184" x2="150" y2="38" stroke="#475569" strokeWidth="3" />
            <rect x="136" y="180" width="28" height="6" fill="#CBD5E1" stroke="#475569" />
            <polygon points="105,34 195,18 205,36 115,52" fill="#0F294A" stroke="#15803D" />
            <line x1="135" y1="29" x2="145" y2="47" stroke="#4ADE80" strokeOpacity="0.6" />
            <line x1="165" y1="24" x2="175" y2="42" stroke="#4ADE80" strokeOpacity="0.6" />
            <path d="M150 68 L225 56 L248 56" stroke="#475569" strokeWidth="2.5" />
            <rect x="215" y="50" width="46" height="14" rx="2" fill="#FFFFFF" stroke="#15803D" />
            <polygon points="218,64 258,64 285,148 190,148" fill="#F59E0B" fillOpacity="0.18" stroke="none" />
            <line x1="220" y1="64" x2="195" y2="142" stroke="#D97706" strokeDasharray="3 4" strokeOpacity="0.7" />
            <line x1="256" y1="64" x2="280" y2="142" stroke="#D97706" strokeDasharray="3 4" strokeOpacity="0.7" />
            <rect x="138" y="88" width="24" height="32" rx="2" fill="#FFFFFF" stroke="#475569" />
            <line x1="144" y1="98" x2="156" y2="98" stroke="#15803D" />
            <line x1="144" y1="106" x2="156" y2="106" stroke="#15803D" />
          </g>
        )}

        {type === 'street-aio' && (
          <g stroke="#15803D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <line x1="110" y1="184" x2="110" y2="62" stroke="#475569" strokeWidth="3.5" />
            <rect x="96" y="180" width="28" height="6" fill="#CBD5E1" stroke="#475569" />
            <polygon points="104,64 236,44 242,58 110,78" fill="#0F294A" stroke="#15803D" />
            <rect x="172" y="64" width="60" height="12" rx="2" fill="#FFFFFF" stroke="#D97706" />
            <polygon points="174,76 230,76 264,158 140,158" fill="#F59E0B" fillOpacity="0.18" stroke="none" />
          </g>
        )}

        {type === 'floodlight-tower' && (
          <g stroke="#15803D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <line x1="160" y1="168" x2="160" y2="44" stroke="#475569" strokeWidth="3.5" />
            <line x1="126" y1="44" x2="194" y2="44" stroke="#475569" strokeWidth="2.5" />
            <rect x="116" y="24" width="26" height="20" rx="2" fill="#FFFFFF" stroke="#D97706" />
            <rect x="147" y="24" width="26" height="20" rx="2" fill="#FFFFFF" stroke="#D97706" />
            <rect x="178" y="24" width="26" height="20" rx="2" fill="#FFFFFF" stroke="#D97706" />
            <polygon points="116,44 204,44 252,140 68,140" fill="#F59E0B" fillOpacity="0.16" stroke="none" />
            <polygon points="88,146 138,136 144,156 94,166" fill="#0F294A" stroke="#15803D" />
            <polygon points="176,136 226,146 220,166 170,156" fill="#0F294A" stroke="#15803D" />
            <rect x="128" y="152" width="64" height="22" rx="2" fill="#FFFFFF" stroke="#475569" />
            <circle cx="144" cy="178" r="7" fill="#E2E8F0" stroke="#475569" />
            <circle cx="176" cy="178" r="7" fill="#E2E8F0" stroke="#475569" />
          </g>
        )}

        {type === 'controller-cabinet' && (
          <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="92" y="24" width="136" height="154" rx="3" fill="#E2E8F0" stroke="#475569" />
            <rect x="102" y="34" width="116" height="134" rx="2" fill="#FFFFFF" stroke="#CBD5E1" />
            <rect x="114" y="44" width="52" height="34" rx="2" fill="#0F294A" stroke="#15803D" />
            <line x1="122" y1="56" x2="156" y2="56" stroke="#4ADE80" strokeWidth="1.5" />
            <line x1="122" y1="64" x2="146" y2="64" stroke="#FBBF24" strokeWidth="1.5" />
            {[90, 108, 126, 144].map((y, idx) => (
              <g key={y}>
                <rect x="114" y={y} width="92" height="12" rx="1" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
                <circle cx="122" cy={y + 6} r="2.2" fill={idx % 2 === 0 ? '#15803D' : '#D97706'} />
                <line x1="130" y1={y + 6} x2="196" y2={y + 6} stroke="#94A3B8" strokeWidth="1" />
              </g>
            ))}
            <rect x="174" y="44" width="32" height="34" rx="2" fill="#FFFBEB" stroke="#D97706" />
            <path d="M190 50 L185 61 H192 L188 72 L197 59 H190 Z" fill="#D97706" />
          </g>
        )}

        {type === 'signal-head' && (
          <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="122" y="22" width="76" height="156" rx="6" fill="#1E293B" stroke="#0F172A" />
            <circle cx="160" cy="52" r="20" fill="#EF4444" fillOpacity="0.25" stroke="#EF4444" />
            <circle cx="160" cy="52" r="12" fill="#EF4444" />
            <circle cx="160" cy="100" r="16" fill="#F59E0B" fillOpacity="0.25" stroke="#F59E0B" />
            <circle cx="160" cy="100" r="9" fill="#F59E0B" />
            <circle cx="160" cy="146" r="16" fill="#22C55E" fillOpacity="0.25" stroke="#22C55E" />
            <circle cx="160" cy="146" r="9" fill="#22C55E" />
            <rect x="108" y="34" width="14" height="8" fill="#CBD5E1" stroke="#475569" />
            <rect x="108" y="156" width="14" height="8" fill="#CBD5E1" stroke="#475569" />
          </g>
        )}

        {(type === 'traffic-pole' || type === 'countdown-pedestrian') && (
          <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="78" y="172" width="36" height="10" fill="#CBD5E1" stroke="#475569" />
            <rect x="91" y="38" width="10" height="134" fill="#FACC15" stroke="#CA8A04" />
            <path d="M101 48 L244 48" stroke="#475569" strokeWidth="4" />
            <path d="M101 62 L134 48" stroke="#475569" strokeWidth="2" />
            <polygon points="74,26 118,16 124,28 80,38" fill="#0F294A" stroke="#15803D" />
            <rect x="160" y="52" width="18" height="40" rx="2" fill="#1E293B" stroke="#0F172A" />
            <circle cx="169" cy="61" r="4" fill="#EF4444" />
            <circle cx="169" cy="72" r="4" fill="#F59E0B" />
            <circle cx="169" cy="83" r="4" fill="#22C55E" />
            <rect x="218" y="52" width="18" height="40" rx="2" fill="#1E293B" stroke="#0F172A" />
            <circle cx="227" cy="61" r="4" fill="#EF4444" />
            <circle cx="227" cy="72" r="4" fill="#F59E0B" />
            <circle cx="227" cy="83" r="4" fill="#22C55E" />
            <rect x="86" y="116" width="20" height="28" rx="2" fill="#FACC15" stroke="#0F172A" />
            <circle cx="96" cy="134" r="4" fill="#0F172A" />
          </g>
        )}
      </svg>
    </div>
  );
}
