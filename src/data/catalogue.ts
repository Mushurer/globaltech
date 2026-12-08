import { MEDIA } from './media';

export type CatalogueCategory =
  | 'all'
  | 'street-solar'
  | 'solar-robots'
  | 'solar-towers';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductModelRow {
  model: string;
  specs: string[];
}

export interface CatalogueProduct {
  id: string;
  category: Exclude<CatalogueCategory, 'all'>;
  categoryLabel: string;
  name: string;
  seriesCode: string;
  tagline: string;
  summary: string;
  keyMetric: string;
  image?: string;
  schematicType:
    | 'street-split'
    | 'street-aio'
    | 'floodlight-tower'
    | 'controller-cabinet'
    | 'signal-head'
    | 'countdown-pedestrian'
    | 'traffic-pole';
  highlights: string[];
  specifications: ProductSpecRow[];
  modelHeaders?: string[];
  modelRows?: ProductModelRow[];
  operatingModes?: { mode: string; behavior: string }[];
}

export const CATALOGUE_CATEGORIES: { id: CatalogueCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'street-solar', label: 'Street Solar Lights' },
  { id: 'solar-robots', label: 'Solar Robots & ITS' },
  { id: 'solar-towers', label: 'Solar Tower & Floodlights' },
];

export const CATALOGUE_PRODUCTS: CatalogueProduct[] = [
  {
    id: 'aio-streetlights',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    name: 'AIO Type Integrated Solar Streetlights',
    seriesCode: 'AIO-40 / 60 / 80 / 120 / 150',
    tagline: 'All-in-one Grade A LiFePO4 & MPPT solar roadway lighting',
    summary:
      'Engineered with a high-efficiency monocrystalline silicon panel (22–24% cell efficiency), Grade A LiFePO4 battery, and IPC 5.0 intelligent power management inside an anti-corrosion aluminum housing.',
    keyMetric: '4,000–18,000 lm · >160 lm/W',
    image: MEDIA.productStreetSolar,
    schematicType: 'street-aio',
    highlights: [
      'Integrated solar lighting assembly with 22–24% efficiency monocrystalline cells',
      'Multi-peak MPPT charging technology with IPC 5.0 power management',
      'Modular battery and LED components for rapid field servicing',
      'Battery capacity retention rated at 90%+ after 2,000 cycles',
      'Anti-corrosion aluminum housing rated IP65 (−20 °C to +60 °C)',
    ],
    specifications: [
      { label: 'Panel Power Range', value: '42–150 W Monocrystalline' },
      { label: 'Solar Cell Efficiency', value: '22–24%' },
      { label: 'System Efficacy', value: '> 160 lm/W' },
      { label: 'Battery Chemistry', value: 'Grade A LiFePO4 (144–960 Wh / 45–300 Ah)' },
      { label: 'Colour Temperature', value: '3000–7500 K (Ra ≥ 70)' },
      { label: 'LED Lifespan', value: '50,000 hours' },
      { label: 'Protection Rating', value: 'IP65' },
      { label: 'Installation Spacing', value: '20–40 m' },
    ],
    modelHeaders: ['Model', 'Solar Panel', 'Luminous Flux', 'Battery', 'Mounting Height'],
    modelRows: [
      { model: 'AIO-40', specs: ['42 W', '4,000 lm', '144 Wh / 45 Ah', '4–6 m'] },
      { model: 'AIO-60', specs: ['60 W', '6,000 lm', '240 Wh / 75 Ah', '6–7 m'] },
      { model: 'AIO-80', specs: ['90 W', '10,000 lm', '384 Wh / 120 Ah', '6–8 m'] },
      { model: 'AIO-120', specs: ['120 W', '15,000 lm', '640 Wh / 200 Ah', '8–10 m'] },
      { model: 'AIO-150', specs: ['150 W', '18,000 lm', '960 Wh / 300 Ah', '10–12 m'] },
    ],
    operatingModes: [
      { mode: 'DEMO', behavior: 'Light on for one minute for rapid installation testing' },
      { mode: 'OFF', behavior: 'Light off continuously, day or night' },
      { mode: 'L Mode', behavior: '100% for 2 h; 70% for 2 h; 30% until dawn' },
      { mode: 'T Mode (Default)', behavior: '100% for 3 h; 50% for 2 h; 20% for 6 h before dawn' },
      { mode: 'M Mode', behavior: 'Whole-night operation at steady reduced output' },
      { mode: 'U Mode', behavior: 'Highlight mode with timed output boost' },
    ],
  },
  {
    id: 'series-split-streetlights',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    name: 'SP / SY / SH Series Split Streetlights',
    seriesCode: 'SY-80 · SH-100-M · SP-200',
    tagline: 'All-in-two modular solar street lighting for arterial highways',
    summary:
      'Separates the monocrystalline solar panel from the bat-wing optical lamp assembly to simplify transport, orientation toward peak solar azimuth, and multi-day rainy-weather autonomy.',
    keyMetric: '3,400–12,000 lm · 5–7 Rainy Days',
    schematicType: 'street-split',
    highlights: [
      'Separate adjustable solar panel and die-cast lamp assembly',
      'Patented bat-wing asymmetric road lens (150°×70° / 155°×55° / 160°×45°)',
      'Weather-responsive discharge management with 5–7 days autonomy',
      'Software and hardware battery protection with charge/load indicators',
      'Remote-controllable lighting profiles on 60 mm pole-top mount',
    ],
    specifications: [
      { label: 'LED Power Range', value: '20–70 W' },
      { label: 'Luminous Flux', value: '3,400–12,000 lm (Up to 160 lm/W)' },
      { label: 'Panel Power Range', value: '60–200 W (6 V / 18 V)' },
      { label: 'Battery Type', value: 'LiFePO4 (192–640 Wh, >2,000 cycles)' },
      { label: 'Rainy-Day Autonomy', value: '5–7 days' },
      { label: 'Mounting Height', value: '5–10 m (60 mm pole-top)' },
      { label: 'Installation Spacing', value: '20–40 m' },
      { label: 'Protection & Temp', value: 'IP65 · −20 °C to +60 °C' },
    ],
    modelHeaders: ['Series', 'Models', 'Configuration', 'Application'],
    modelRows: [
      { model: 'SY Series', specs: ['SY-80, SY-100', 'All-in-Two Compact', 'Urban streets & campuses'] },
      { model: 'SH Series', specs: ['SH-100-M, SH-120-M', 'All-in-Two High-Output', 'Collector roads & estates'] },
      { model: 'SP Series', specs: ['SP-150, SP-200-A, SP-200', 'Heavy-Duty Arterial', 'Highways & toll plazas'] },
    ],
  },
  {
    id: 'solar-tower-mobile-mast',
    category: 'solar-towers',
    categoryLabel: 'Solar Tower Lights',
    name: 'Autonomous Solar Tower Light Systems',
    seriesCode: 'GST-TOWER-480 / MAST',
    tagline: 'High-mast off-grid floodlight towers for mines, yards & roadworks',
    summary:
      'Self-contained telescopic high-mast lighting tower combining high-output F3 LED floodlights, fold-out monocrystalline PV wings, and LiFePO4 battery storage for silent, zero-fuel night operations.',
    keyMetric: 'Up to 80,000 lm · Zero Diesel',
    image: MEDIA.productSolarTower,
    schematicType: 'floodlight-tower',
    highlights: [
      'Quad high-output LED floodlight head array with 7° to 120° beam angles',
      'Zero fuel cost, zero engine noise, and zero emissions for 24/7 sites',
      'Hot-dip galvanized telescopic mast (6–9 m) with wind-stabilized outriggers',
      '20 kV surge protection and IP66 sealed die-cast ADC12 aluminum optics',
      'Optional microwave motion dimming and automated dusk-to-dawn controller',
    ],
    specifications: [
      { label: 'Luminous Output', value: '55,000–80,000 lm (±5%)' },
      { label: 'System Efficacy', value: '110–160 lm/W' },
      { label: 'Mast Elevation', value: '6 m – 9 m Telescopic Galvanized' },
      { label: 'Ingress Protection', value: 'IP66 Dust & Heavy Water Jet' },
      { label: 'Surge Protection', value: '20 kV Integrated' },
      { label: 'Operating Temp', value: '−40 °C to +60 °C' },
      { label: 'Beam Angles', value: '7° / 15° / 30° / 60° / 90° / 120°' },
      { label: 'Rated LED Lifetime', value: '> 50,000 hours' },
    ],
  },
  {
    id: 'f3-led-floodlights',
    category: 'solar-towers',
    categoryLabel: 'Solar Tower Lights',
    name: 'F3 High-Output LED Floodlight',
    seriesCode: 'ST-F3-400W / ST-F3-480W',
    tagline: 'Precision high-mast & area lighting for stadiums, bridges & yards',
    summary:
      'Industrial area floodlight engineered in die-cast ADC12 aluminum with multiple narrow and asymmetric road optics (T2M / T3M / T4M) for tower masts, tunnels, billboards, and public plazas.',
    keyMetric: '80,000 lm · IP66 · 20 kV Surge',
    schematicType: 'floodlight-tower',
    highlights: [
      'High-power-factor driver (PF ≥ 0.95, efficiency > 92%, THD ≤ 10%)',
      '20 kV surge protection built for exposed high-mast installations',
      'Supports 0–10 V, PWM, and DALI dimming plus 3/5/7-pin NEMA receptacle',
      'Multiple San’an, Osram, or Philips LED package configurations',
    ],
    specifications: [
      { label: 'Model Reference', value: 'ST-F3-400W / ST-F3-480W' },
      { label: 'Input Voltage', value: '100–277 V AC (50 / 60 Hz) / Solar Inverter' },
      { label: 'Luminous Flux', value: '55,000–80,000 lm ±5%' },
      { label: 'Housing Material', value: 'Die-cast ADC12 Aluminium (15–17 kg)' },
      { label: 'Road Optics', value: 'T2M / T3M / T4M & 7°–120°' },
      { label: 'Optional Sensors', value: 'Photocell / Microwave Motion Sensor' },
    ],
    modelHeaders: ['Efficacy', 'Luminous Flux', 'LED Package', 'Lens Type'],
    modelRows: [
      { model: '110 lm/W', specs: ['55,000 lm ±5%', '3535', '4-in-one'] },
      { model: '120 lm/W', specs: ['60,000 lm ±5%', '3030', '12-in-one'] },
      { model: '140 lm/W', specs: ['70,000 lm ±5%', '3030', '16-in-one'] },
      { model: '150 lm/W', specs: ['75,000 lm ±5%', '5050', '4-in-one'] },
      { model: '160 lm/W', specs: ['80,000 lm ±5%', '3030', '24-in-one'] },
    ],
  },
  {
    id: 'itc3-signal-controller',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'ITC-3 Adaptive Signal Controller',
    seriesCode: 'ITC-3 · SWARCO Partnership',
    tagline: 'AI-ready adaptive traffic robot controller with dual safety CPUs',
    summary:
      'Supplied in partnership with SWARCO Technology (Denmark), the ITC-3 combines a Linux ARM platform, dual safety CPUs, and adaptive flow-to-capacity algorithms engineered for solar-hybrid urban intersections.',
    keyMetric: 'Up to 64 Signal Groups · SIL 3',
    image: MEDIA.productSolarRobot,
    schematicType: 'controller-cabinet',
    highlights: [
      'Adaptive signal control calculates flow-to-capacity every cycle',
      'Corridor green-wave coordination across multiple urban junctions',
      'Dual safety CPUs with 20–200 ms safety reaction & 100 ms resolution',
      'Seawater-resistant aluminum cabinet (1300×900×420 mm, 80 kg)',
      'Supports SWARCO OMNIA, SCATS, SCOOT/UTMC & STCIP/NTCIP protocols',
    ],
    specifications: [
      { label: 'System Voltage', value: '80–260 V AC / Solar Hybrid Inverter' },
      { label: 'Signal Groups', value: '6, 12 or 24 standard (Max 64)' },
      { label: 'Loop / Digital I/O', value: '128 Loop Detectors / 128 Digital I/O' },
      { label: 'Operator Interface', value: 'Integrated 800 × 480 Touchscreen' },
      { label: 'Protocols & Standards', value: 'STCIP, STREAMS, NTCIP · EN 50556, EN 12675' },
      { label: 'Cabinet Construction', value: 'Seawater-resistant Aluminium (10+ yr life)' },
    ],
  },
  {
    id: 'e100-sw200-controllers',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'E100 & SW200 Traffic Controllers',
    seriesCode: 'E100 · SW200 Modular ITS',
    tagline: 'Centralised & networked 48-to-112-way intersection controllers',
    summary:
      'Embedded Linux ARM controllers engineered for municipal corridors requiring GPS wireless coordination, VIP/BRT priority, pedestrian triggers, and remote NTCIP fault diagnostics.',
    keyMetric: '48–112 Outputs · GPS Sync',
    schematicType: 'controller-cabinet',
    highlights: [
      'E100 supports 56-way expandable to 112-way signal outputs & 28 vehicle inputs',
      'SW200 6U modular 19-inch rack architecture with 48 outputs / 16 groups',
      'Wireless green-wave coordination via optional GPS timing module',
      'Built-in over-voltage protection, door-opening alarm & yellow flashing fallback',
    ],
    specifications: [
      { label: 'E100 Capacity', value: '56-way (expandable to 112-way) · 40 schedules' },
      { label: 'SW200 Capacity', value: '48 outputs / 16 groups · < 30 W draw' },
      { label: 'Processor', value: '32-bit ARM Microcontroller (Embedded Linux)' },
      { label: 'Interfaces', value: 'RS232, RS485 (Countdown), 10/100M Ethernet, USB, GPS' },
      { label: 'Priority Modes', value: 'BRT, VIP Vehicle Priority, Pedestrian Trigger' },
      { label: 'Operating Range', value: '−40 °C to +70 °C · IP54 Enclosure' },
    ],
  },
  {
    id: 'futura-ciway-signals',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Futura / Ciway & CL LED Signal Heads',
    seriesCode: 'CY-200-F · CY-300-F · CY 322K-HF · CL-S',
    tagline: 'EN 12368 certified anti-phantom polycarbonate LED traffic heads',
    summary:
      'Slim UV-stabilized polycarbonate 200 mm, 300 mm, and 300/200 combination (KOMBI) traffic signal heads with FUTURLED anti-phantom optics and optional integrated countdown displays.',
    keyMetric: '>400 cd · 80,000+ hrs · EN 12368',
    schematicType: 'signal-head',
    highlights: [
      '200 mm (>200 cd) and 300 mm (>400 cd) high-visibility Red/Amber/Green modules',
      'Class 5 anti-phantom optical design eliminates sun-glare false readings',
      'Low power draw (12 W bright / 4 W dimmed) ideal for solar-powered intersections',
      'CY 322K-HF 300/200 combination signal with polycarbonate & aluminum brackets',
    ],
    specifications: [
      { label: 'Optical Diameters', value: '200 mm (210 mm) & 300 mm' },
      { label: 'Power per Module', value: '12 W Bright / 4 W Dimmed (230/160 V or 12–24 V DC)' },
      { label: 'Ingress Protection', value: 'IP55 Head / IP65 Optical Module' },
      { label: 'Impact Resistance', value: 'Class IR3 / IK08 (IEC 62262)' },
      { label: 'LED Lifespan', value: '> 80,000 hours (CL-S) · 3-Year Warranty' },
      { label: 'Compliance', value: 'EN 12368, CE & RoHS' },
    ],
  },
  {
    id: 'countdown-pedestrian-poles',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Countdown Timers, Pedestrian Units & Poles',
    seriesCode: 'RYG-300 · Smart Pedestrian · Cantilever Poles',
    tagline: 'Complete intersection hardware from push buttons to overhead poles',
    summary:
      '300 mm 3-color RYG digital countdown timers, Smart Pedestrian crossing push buttons, and software-analyzed hot-dip galvanized cantilever & standard traffic poles.',
    keyMetric: '6.4 m Cantilever · 3-Color RYG',
    schematicType: 'traffic-pole',
    highlights: [
      '300 mm 3-color RYG countdown timer in UV-stabilized polycarbonate',
      'Smart Pedestrian push button units (100/200/300 mm) for city & school crossings',
      'Overhead single & double arm cantilever poles (6.4 m octagonal mast)',
      'Standard 110 mm hot-dip galvanized mild steel poles (3.3 m to 4 m)',
    ],
    specifications: [
      { label: 'Countdown Display', value: '300 mm Red / Yellow / Green high-brightness LED' },
      { label: 'Pedestrian Module', value: '100 / 200 / 300 mm UV-Polycarbonate (Red/Green)' },
      { label: 'Overhead Mast', value: '6.4 m Octagonal Mast · Single or Double Cantilever Arm' },
      { label: 'Standard Frame Pole', value: '110 mm Mild Steel · 3.3–4.0 m Hot-Dip Galvanized' },
      { label: 'Standard Finishes', value: 'Traffic Yellow / Galvanized Silver' },
    ],
  },
];
