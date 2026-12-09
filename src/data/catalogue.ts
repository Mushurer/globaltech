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
    | 'kombi-signal'
    | 'countdown-timer'
    | 'pedestrian-button'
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
    id: 'series-split-streetlights',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    name: 'Series Type Streetlights (SP / SY / SH)',
    seriesCode: 'SY-80 · SY-100 · SH-100-M · SH-120-M · SP-150 · SP-200',
    tagline: 'All-in-two modular solar street lighting for arterial highways & tollgates',
    summary:
      'Separates the monocrystalline silicon solar panel from the lighting assembly with patented bat-wing road optics, simplifying transport, optimal solar orientation, and field maintenance.',
    keyMetric: '3,400 to 12,000 lm · 5 to 7 Rainy Days',
    image: MEDIA.pdfSeriesSplit,
    schematicType: 'street-split',
    highlights: [
      'Separate solar panel and lamp assembly for flexible solar azimuth alignment',
      'Monocrystalline silicon solar cells (17 to 20% efficiency, 60 to 200 W)',
      'Long-life LiFePO4 battery (>2,000 cycles, 192 to 640 Wh) with 5 to 7 rainy-day autonomy',
      'Patented bat-wing asymmetric lens (150°×70° / 155°×55° / 160°×45°)',
      'IPC 5.0 intelligent power control & weather-responsive discharge management',
      'Battery, charging & load indicators with software/hardware protection and remote modes',
    ],
    specifications: [
      { label: 'LED Power Range', value: '20 to 70 W' },
      { label: 'Luminous Flux', value: '3,400 to 12,000 lm (Up to 160 lm/W)' },
      { label: 'Colour Temp / CRI', value: '6000 to 7500 K · Ra ≥ 70' },
      { label: 'Panel Power & Voltage', value: '60 to 200 W Monocrystalline · 6 V / 18 V' },
      { label: 'Battery Energy', value: 'LiFePO4 · 192 to 640 Wh (> 2,000 cycles)' },
      { label: 'Rainy-Day Operation', value: '5 to 7 days' },
      { label: 'Mounting Height & Pole', value: '5 to 10 m · 60 mm pole-top · 20 to 40 m spacing' },
      { label: 'Protection & Temp', value: 'IP65 · −20 °C to +60 °C · 50,000 hrs LED life' },
    ],
    modelHeaders: ['Series', 'Models', 'Configuration', 'Primary Application'],
    modelRows: [
      { model: 'SY Series', specs: ['SY-80, SY-100', 'All-in-Two Compact', 'Urban streets & campuses'] },
      { model: 'SH Series', specs: ['SH-100-M, SH-120-M', 'All-in-Two Mid/High', 'Collector roads & estates'] },
      { model: 'SP Series', specs: ['SP-150, SP-200-A, SP-200', 'Heavy-Duty Highway', 'Arterial highways & tollgates'] },
    ],
  },
  {
    id: 'aio-streetlights',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    name: 'AIO Type Integrated Solar Streetlights',
    seriesCode: 'AIO-40 / 60 / 80 / 120 / 150',
    tagline: 'All-in-one Grade A LiFePO4 & multi-peak MPPT solar roadway lighting',
    summary:
      'Engineered with a high-efficiency monocrystalline silicon panel (22 to 24% cell efficiency), Grade A LiFePO4 battery, and IPC 5.0 intelligent power management inside an anti-corrosion aluminum shell.',
    keyMetric: '4,000 to 18,000 lm · >160 lm/W',
    image: MEDIA.pdfAioStreet,
    schematicType: 'street-aio',
    highlights: [
      'Integrated solar lighting assembly with 22 to 24% efficiency monocrystalline cells',
      'Multi-peak MPPT charging technology with IPC 5.0 power management',
      'Modular battery and LED components for rapid field servicing',
      'Battery capacity retention rated at 90%+ after 2,000 cycles',
      'Anti-corrosion aluminum housing rated IP65 (−20 °C to +60 °C, charge > 0 °C)',
    ],
    specifications: [
      { label: 'Panel Power & Efficiency', value: '42 to 150 W Monocrystalline · 22 to 24%' },
      { label: 'System Efficacy', value: '> 160 lm/W' },
      { label: 'Battery Chemistry', value: 'Grade A LiFePO4 (144 to 960 Wh / 45 to 300 Ah)' },
      { label: 'Colour Temp / CRI', value: '3000 to 7500 K · Ra ≥ 70' },
      { label: 'LED Lifespan', value: '50,000 hours' },
      { label: 'Protection Rating', value: 'IP65' },
      { label: 'Installation Spacing', value: '20 to 40 m' },
      { label: 'Operating / Charge Temp', value: '−20 °C to +60 °C (Charge above 0 °C)' },
    ],
    modelHeaders: ['Model', 'Solar Panel', 'Luminous Flux', 'Battery', 'Mounting Height'],
    modelRows: [
      { model: 'AIO-40', specs: ['42 W', '4,000 lm', '144 Wh / 45 Ah', '4 to 6 m'] },
      { model: 'AIO-60', specs: ['60 W', '6,000 lm', '240 Wh / 75 Ah', '6 to 7 m'] },
      { model: 'AIO-80', specs: ['90 W', '10,000 lm', '384 Wh / 120 Ah', '6 to 8 m'] },
      { model: 'AIO-120', specs: ['120 W', '15,000 lm', '640 Wh / 200 Ah', '8 to 10 m'] },
      { model: 'AIO-150', specs: ['150 W', '18,000 lm', '960 Wh / 300 Ah', '10 to 12 m'] },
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
    id: 'solar-tower-mobile-mast',
    category: 'solar-towers',
    categoryLabel: 'Solar Tower Lights',
    name: 'Autonomous Solar Tower Light Systems',
    seriesCode: 'GST-TOWER-480 / MAST',
    tagline: 'High mast off-grid floodlight towers for mines, freight yards & roadworks',
    summary:
      'Self-contained telescopic high mast lighting tower combining high-output F3 LED floodlights, fold-out monocrystalline PV wings, and LiFePO4 battery storage for silent, zero-fuel night operations.',
    keyMetric: 'Up to 80,000 lm · Zero Diesel',
    image: MEDIA.pdfSolarTower,
    schematicType: 'floodlight-tower',
    highlights: [
      'Quad high-output LED floodlight head array with 7° to 120° beam angles',
      'Zero fuel cost, zero engine noise, and zero emissions for 24/7 sites',
      'Hot-dip galvanized telescopic mast (6 to 9 m) with wind-stabilized outriggers',
      '20 kV surge protection and IP66 sealed die-cast ADC12 aluminum optics',
      'Optional microwave motion dimming and automated dusk-to-dawn controller',
    ],
    specifications: [
      { label: 'Luminous Output', value: '55,000 to 80,000 lm (±5%)' },
      { label: 'System Efficacy', value: '110 to 160 lm/W' },
      { label: 'Mast Elevation', value: '6 m to 9 m Telescopic Galvanized' },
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
    name: 'F3 High-Output LED Floodlights',
    seriesCode: 'ST-F3-400W / ST-F3-480W',
    tagline: 'AC & solar-inverter area lighting for roads, billboards, tunnels & plazas',
    summary:
      'High-output industrial floodlight engineered in die-cast ADC12 aluminium (15 to 17 kg) with narrow to wide beam optics and asymmetric T2M/T3M/T4M distributions for exposed outdoor installations.',
    keyMetric: '55,000 to 80,000 lm · IP66 · 20 kV',
    image: MEDIA.pdfF3Floodlight,
    schematicType: 'floodlight-tower',
    highlights: [
      'Universal 100 to 277 V AC (50/60 Hz) driver (>92% efficiency, PF ≥ 0.95, THD ≤ 10%)',
      '20 kV surge protection rated for heavy wet outdoor conditions (10 to 90% RH)',
      '0 to 10 V / PWM / DALI dimming with photocell or microwave motion sensor options',
      'Optional 3-pin, 5-pin, or 7-pin NEMA receptacle & San’an / Osram / Philips LEDs',
      'Built for roads, large outdoor yards, billboards, tunnels, bridges, and public squares',
    ],
    specifications: [
      { label: 'Catalogue Models', value: 'ST-F3-400W · ST-F3-480W' },
      { label: 'Input & Electrical', value: '100 to 277 V AC, 50/60 Hz · PF ≥ 0.95 · Eff > 92%' },
      { label: 'Luminous Flux & CCT', value: '55,000 to 80,000 lm ±5% · 2700 to 5700 K (Ra > 70)' },
      { label: 'Housing & Net Weight', value: 'Die-cast ADC12 Aluminium · 15 kg (17 kg w/ hood)' },
      { label: 'Beam & Road Optics', value: '7°/15°/30°/60°/90°/120° · T2M / T3M / T4M' },
      { label: 'Protection & Life', value: 'IP66 · 20 kV Surge · −40 °C to +60 °C · >50,000 hrs' },
    ],
    modelHeaders: ['Efficacy', 'Luminous Flux', 'LED Package', 'Lens Configuration'],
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
    name: 'ITC-3 Signal Controller',
    seriesCode: 'ITC-3 · SWARCO Partnership',
    tagline: 'Adaptive intersection control & connected traffic management',
    summary:
      'Supplied in partnership with SWARCO Technology (Denmark), the ITC-3 combines an ARM Linux platform, dual safety CPUs (SIL 3 to IEC 61508), and real-time flow-to-capacity adaptive algorithms.',
    keyMetric: 'Up to 64 Groups · 128 Loops',
    image: MEDIA.pdfItc3Controller,
    schematicType: 'controller-cabinet',
    highlights: [
      'Adaptive signal control optimizes cycle time & green splits every cycle',
      'Corridor green-wave offsets, traffic-actuated & time-based plan selection',
      'Dual safety CPUs (20 to 200 ms safety reaction, 100 ms control resolution)',
      'TIC-800 eight-loop auto-tuning detector card (up to 300 m feeder length)',
      'SWARCO OMNIA / Cloud, SCATS, SCOOT/UTMC & Traffic Light Assistant ready',
      'Integrated 800 × 480 touchscreen, GUI dashboard & optional AI analytics support',
    ],
    specifications: [
      { label: 'System Voltage', value: '80 to 260 V AC (Solar Hybrid Inverter Compatible)' },
      { label: 'Signal Groups', value: '6, 12 or 24 Standard (Maximum 64 Signal Groups)' },
      { label: 'Loops & Digital I/O', value: '128 Loop Detector Inputs · 128 Digital I/O' },
      { label: 'Core Hardware', value: 'ARM Linux w/ RTC · Shielded 30 W PSU (+5 V / +12 V DC)' },
      { label: 'Cabinet Construction', value: 'Seawater-resistant Aluminium · 1300×900×420 mm · 80 kg' },
      { label: 'Protocols & Standards', value: 'STCIP, STREAMS, NTCIP · EN 50556, EN 12675 (10+ yr life)' },
    ],
  },
  {
    id: 'e100-signal-controller',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'E100 Signal Controller',
    seriesCode: 'E100 · Centralised Coordination',
    tagline: 'Expandable 56-to-112-way arterial & GPS wireless traffic controller',
    summary:
      'Centralised intersection controller built on an ARM main control chip with Embedded Linux, supporting command-center coordination, GPS wireless green waves, VIP/BRT priority, and phone/tablet operation.',
    keyMetric: '56 to 112 Ways · 40 Schedules',
    image: MEDIA.pdfE100Controller,
    schematicType: 'controller-cabinet',
    highlights: [
      'Centralised, multi-period fixed-time, self-adaptive & off-line arterial coordination',
      'Wireless green-wave synchronization via optional GPS timing module',
      'Manual phase stepping, semi-actuated control & pedestrian crossing triggers',
      'Monitoring: traffic data analysis, fault alarms, yellow flash, all-red & door alarm',
      'Optional BRT priority, VIP priority & mobile phone/tablet terminal control',
    ],
    specifications: [
      { label: 'Signal Outputs', value: '56-way (Expandable to 112-way Signal Outputs)' },
      { label: 'Detection Inputs', value: '28 Vehicle Inputs + 8 Pedestrian-Request Inputs (RJ45)' },
      { label: 'Timing Capacity', value: '40 Schedules · 16 Stage/Period Tables · 24 Phases · 32 Plans' },
      { label: 'Serial & Display', value: '3 × EIA RS232 (1200 to 115200 bps) · 1 × RS485 (Countdown)' },
      { label: 'Network & Sync', value: '10/100M Adaptive Ethernet · USB 2.0 · GPS Time Service' },
      { label: 'Aux Interfaces', value: '2 × Pedestrian Dry-Contact · 1 × Optocoupler Flash Interface' },
    ],
  },
  {
    id: 'sw200-signal-controller',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'SW200 Signal Controller',
    seriesCode: 'SW200 · 48-Output Networked',
    tagline: '48-output 6U modular 19-inch rack intelligent road traffic controller',
    summary:
      'Intelligent networking traffic controller housed in a 19-inch rack enclosure with 6U modular control and SCR driving boards, ultra-low <30 W power draw, and NTCIP remote diagnostics.',
    keyMetric: '48 Outputs / 16 Groups · < 30 W',
    image: MEDIA.pdfSw200Controller,
    schematicType: 'controller-cabinet',
    highlights: [
      '6U modular control and driving boards for rapid plug-in field servicing',
      'SCR-based traffic signal switching with per-channel LED lamp & voltage meters',
      'Remote NTCIP diagnostics, alarm reporting & self-degraded fallback operation',
      '6 operating modes: Fixed-time, Actuated, Pedestrian, Manual, Green-wave & Remote',
    ],
    specifications: [
      { label: 'Processor & Format', value: '32-bit ARM · 6U Modular Boards in 19-inch Rack' },
      { label: 'Working Voltage & Power', value: 'AC 85 to 264 V, 50/60 Hz · Less than 30 W' },
      { label: 'Outputs & Plans', value: '48 Outputs / 16 Groups · 16 Stage Plans & 16 Schedules' },
      { label: 'Detector & Sync', value: '24 I/O Signal Inputs · GPS Accurate Timing' },
      { label: 'Interfaces & Protocol', value: 'NTCIP · Network Port, 1×RS485, 2×RS232, USB, Pedestrian' },
      { label: 'Environment Rating', value: 'IP54 · −40 °C to +70 °C · < 95% RH Non-Condensing' },
    ],
  },
  {
    id: 'futura-ciway-signals',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Futura / Ciway LED Signal Heads',
    seriesCode: 'CY-200-F · CY-300-F (200 & 300 mm)',
    tagline: 'EN 12368 anti-phantom Class 5 polycarbonate signal heads with FUTURLED optics',
    summary:
      'Slim UV-stabilized polycarbonate 1, 2, or 3-aspect traffic signal heads featuring FUTURLED optics, vertical or horizontal mounting, and high-visibility >200 cd (210 mm) and >400 cd (300 mm) modules.',
    keyMetric: '>400 cd · Class 5 Anti-Phantom',
    image: MEDIA.pdfFuturaHeads,
    schematicType: 'signal-head',
    highlights: [
      'UV-stabilized polycarbonate enclosure in 1, 2, or 3 aspects (vertical/horizontal)',
      'Class 5 tinted lens phantom-signal protection eliminates sunlight washout',
      'Day/night dual voltage dimming (230 V AC 12 W bright / 160 V AC 4 W dimmed)',
      'Finishes: Pebble-grey, fir-green, black, orange & silver-grey with PC/Alu brackets',
    ],
    specifications: [
      { label: 'Optical Diameters', value: '210 mm (> 200 cd) & 300 mm (> 400 cd) · R / A / G' },
      { label: 'Operating Power', value: '230 V AC (12 W Bright) / 160 V AC (4 W Dimmed ~50%)' },
      { label: 'Ingress & Impact', value: 'Head IP55 · Module IP65 · Impact Class IR3 · −40 to +60 °C' },
      { label: 'Mounting Brackets', value: '168 mm Polycarbonate · 105 / 183 / 240 mm Aluminium' },
      { label: 'Standards', value: 'EN 12368 & CE Certified' },
    ],
    modelHeaders: ['Configuration', '210 mm (W × H × D)', '300 mm (W × H × D)'],
    modelRows: [
      { model: '1 Aspect', specs: ['260 × 316 × 105 mm', '350 × 406 × 140 mm'] },
      { model: '2 Aspects', specs: ['260 × 576 × 105 mm', '350 × 756 × 140 mm'] },
      { model: '3 Aspects', specs: ['260 × 836 × 105 mm', '350 × 1106 × 140 mm'] },
    ],
  },
  {
    id: 'cy-322k-hf-combination-signal',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'CY 322K-HF 300/200 Combination Signal',
    seriesCode: 'CY 322K-HF · Combia Ciway KOMBI (1058-Z0800M1)',
    tagline: 'Mixed-size 300 mm upper aspect & 200 mm lower aspects for arterial visibility',
    summary:
      'High-visibility Combia Ciway KOMBI combination traffic head pairing an oversized 300 mm primary Red aspect with 200 mm lower aspects in 2K and 3K configurations for complex urban junctions.',
    keyMetric: '300 / 200 mm KOMBI · 2K / 3K',
    image: MEDIA.pdfCy322kKombi,
    schematicType: 'kombi-signal',
    highlights: [
      '300 mm oversized upper aspect (290 mm depth w/ visor) + 200 mm lower aspects',
      'Supports 2-aspect (2K) and 3-aspect (3K) modular combinations (Art. 1058-Z0800M1)',
      'Drawing ref TC:1058-Z0800-M1-01 engineered for heavy cantilever or post mounting',
      'Choice of PC 70 / PC 175 polycarbonate or ALU 105 / ALU 183 / ALU 240 brackets',
    ],
    specifications: [
      { label: 'Product Family', value: 'Combia Ciway KOMBI (Rev a01, Drawing TC:1058-Z0800-M1-01)' },
      { label: 'Aspect Arrangement', value: '300 mm Upper Aspect · 200 mm Lower Aspect(s) · 2K / 3K' },
      { label: '300 mm Section Depth', value: '204 mm Housing · 213 mm + Front · 290 mm w/ Visor' },
      { label: '200 mm Section Depth', value: '150 mm Housing · 155 mm + Front · 194 mm w/ Visor' },
    ],
    modelHeaders: ['Bracket Model', 'Material', 'Designation', '2K Dimension "X"', '3K Dimension "X"'],
    modelRows: [
      { model: 'PC 70', specs: ['Polycarbonate', '70 mm', '767 ± 12 mm', '1047 ± 11 mm'] },
      { model: 'PC 175', specs: ['Polycarbonate', '175 mm', '783 ± 5 mm', '1063 ± 5 mm'] },
      { model: 'ALU 105/183/240', specs: ['Aluminium', '105 / 183 / 240 mm', '774 ± 15 mm', '1054 ± 15 mm'] },
    ],
  },
  {
    id: 'cl-led-traffic-signals',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'CL-LED 200 & 300 mm Traffic Signals',
    seriesCode: 'CL-200-S · CL-300-S (ST320T-JD-A3B)',
    tagline: 'Clear-lens high-intensity EPISTAR DIP LED signals rated >80,000 hours',
    summary:
      'Modular clear-lens traffic signal heads with UV-resistant polycarbonate optics, stainless-steel wing-nut maintenance access, neoprene door sealing, and optional inbuilt digital countdown timers.',
    keyMetric: '>80,000 hrs · 12 to 24 V DC / AC',
    image: MEDIA.pdfClHeads,
    schematicType: 'signal-head',
    highlights: [
      'Direct solar-DC option (12 to 24 V DC or 42 V AC) alongside standard 85 to 265 V AC',
      '5 mm EPISTAR DIP LEDs behind transparent, impact-resistant anti-phantom lenses',
      'Tool-free stainless-steel wing-nut access with waterproof neoprene door seals',
      'Available with integrated digital countdown timer & aluminium backing board',
    ],
    specifications: [
      { label: 'Models & Optical Sizes', value: 'CL-200-S (200 mm) & CL-300-S (300 mm)' },
      { label: 'Power Supply Options', value: '85 to 265 V AC (50/60 Hz) · Optional 12 to 24 V DC / 42 V AC' },
      { label: 'Light Source', value: '5 mm EPISTAR DIP LEDs · Declared > 80,000 hrs' },
      { label: 'Protection & Operating', value: 'IP55 (IEC 60529) · IK08 / IR3 · −40 °C to +80 °C' },
      { label: 'Compliance & Warranty', value: 'EN 12368, CE & RoHS · 3-Year Manufacturer Warranty' },
      { label: 'Finish & Brackets', value: 'Black UV-Polycarbonate Standard · Alu Arm / Steel L-Brackets' },
    ],
  },
  {
    id: 'countdown-timer-ryg',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Countdown Timer (3 Color RYG)',
    seriesCode: 'RYG-300 · 3 Color Digital',
    tagline: 'High-efficiency 300 mm three-color Red / Yellow / Green countdown signal',
    summary:
      'High-brightness 300 mm signal head with an inbuilt three-color RYG digital countdown timer, engineered in UV-stabilized polycarbonate to endure mechanical stress and harsh outdoor weather.',
    keyMetric: '300 mm · Red / Yellow / Green',
    image: MEDIA.pdfCountdownRyg,
    schematicType: 'countdown-timer',
    highlights: [
      'Large 300 mm numeric LED array displays live Red, Yellow, or Green phase remaining time',
      'Direct RS485 interface compatibility with ITC-3, E100, and SW200 traffic controllers',
      'UV-stabilized polycarbonate enclosure built against mechanical impact and rain',
      'Improves driver start-up reaction times and intersection throughput at busy junctions',
    ],
    specifications: [
      { label: 'Optical Dimension', value: '300 mm Full Digital Matrix' },
      { label: 'Available LED Colours', value: 'Red / Yellow / Green (Auto Phase-Synced)' },
      { label: 'Housing Material', value: 'UV-Stabilized Polycarbonate (Weather & Stress Resistant)' },
    ],
  },
  {
    id: 'smart-pedestrian-push-buttons',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Smart Pedestrian Push Buttons',
    seriesCode: 'SMART PEDESTRIAN · 100 / 200 / 300 mm',
    tagline: 'Smart physical crossing request units for city streets & school zones',
    summary:
      'Rugged tactile pedestrian crossing units combining high-contrast "PLEASE WAIT" illuminated signage with animated Red/Green pedestrian indicators for safe municipal and school crosswalks.',
    keyMetric: '100 / 200 / 300 mm · Red / Green',
    image: MEDIA.pdfPedestrianBtn,
    schematicType: 'pedestrian-button',
    highlights: [
      'Smart tactile push-button trigger sends instant pedestrian-request phase to controller',
      'Clear Red/Green illuminated walking figures and high-contrast "PLEASE WAIT" display',
      'UV-stabilized high-visibility yellow polycarbonate body for roadside durability',
      'Available in modular 100 mm, 200 mm, 300 mm sizes and multi-unit combinations',
    ],
    specifications: [
      { label: 'Enclosure Material', value: 'UV-Stabilized High-Visibility Polycarbonate' },
      { label: 'Dimensions', value: '100 mm, 200 mm, 300 mm & Modular Combinations' },
      { label: 'LED Indications', value: 'Red / Green Pedestrian Signal & Wait Display' },
      { label: 'Deployment Focus', value: 'Urban Crossings, School Zones, BRT & Civic Hubs' },
    ],
  },
  {
    id: 'traffic-poles-support',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    name: 'Traffic Poles (Overhead & Frame)',
    seriesCode: '6.4 m Octagonal Cantilever · 110 mm Frame Pole',
    tagline: 'Software-engineered cantilever gantries & hot-dip galvanized support poles',
    summary:
      'Complete intersection structural support lineup spanning computer-analyzed single and double cantilever overhead poles (6.4 m mast, 8 m arms) to hot-dip galvanized 110 mm standard poles.',
    keyMetric: '6.4 m Mast · 8 m Cantilever · 3.3 to 4 m',
    image: MEDIA.pdfTrafficPole,
    schematicType: 'traffic-pole',
    highlights: [
      'Overhead masts analyzed by structural software across shaft, arm & base plate',
      'Available in Single Arm and Double Arms configurations (6.4 m mast, up to 8 m arm)',
      'Standard 110 mm mild steel poles (3.3 m to 4.0 m) hot-dip galvanized for zero rust',
      'Supplied in factory Yellow or Galvanized Silver finish with site final finish coating',
    ],
    specifications: [
      { label: 'Overhead Structure', value: '6.4 m Octagonal Mast · Single or Double 8 m Cantilever Arm' },
      { label: 'Standard Pole', value: '110 mm Mild Steel Tubular · 3.3 m to 4.0 m Height' },
      { label: 'Corrosion Protection', value: 'Hot-Dip Galvanized Coating' },
      { label: 'Available Finishes', value: 'Traffic Yellow / Galvanized Silver' },
    ],
  },
  {
    id: 'commercial-security-solar-kit',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    name: 'Commercial Security Dusk-to-Dawn Solar Kit',
    seriesCode: 'GST-SEC-6000 · Pole & Arm Integrated',
    tagline: 'High-lumen IP65 perimeter & industrial estate solar streetlamp kit',
    summary:
      'Complete dusk-to-dawn commercial solar security luminaire pairing a high-output multi-chip LED flood array, separate tilted monocrystalline PV module, and heavy-duty pole mounting bracket.',
    keyMetric: 'IP65 · Radar Motion + Dusk-to-Dawn',
    image:
      '/assets/aistudio/Dengmall_6000w_Led_Solar_Street_Light_Outdoor_Dusk_To_Dawn_Commercial_Security_fb1b478b.jpg',
    schematicType: 'street-split',
    highlights: [
      'Multi-array high-brightness SMD LED optical grid for wide estate & perimeter coverage',
      'Independent tiltable monocrystalline PV panel for optimal northern winter sun capture',
      'Dusk-to-dawn photocell automation with microwave motion boost & remote timer control',
      'Quick-clamp galvanized steel bracket for existing walls, gates, and 5 to 8 m poles',
    ],
    specifications: [
      { label: 'Ingress Protection', value: 'IP65 Weatherproof Housing' },
      { label: 'Control Modes', value: 'Dusk-to-Dawn Photocell · Radar Motion · Remote Timer' },
      { label: 'Battery Chemistry', value: 'LiFePO4 High-Cycle Pack (3 to 5 Rainy Days)' },
      { label: 'Recommended Height', value: '5 to 8 m Pole or Perimeter Wall Arm' },
      { label: 'Primary Use', value: 'Industrial Gates, Logistics Yards, Complexes & Campuses' },
    ],
  },
  {
    id: 'solar-corridor-surveillance-unit',
    category: 'solar-towers',
    categoryLabel: 'Solar Tower Lights',
    name: 'Solar Corridor Surveillance & Telemetry Unit',
    seriesCode: 'GST-PTZ-SOLAR · 4G/GSM Off-Grid',
    tagline: 'Autonomous solar PTZ monitoring camera for intersections & freight yards',
    summary:
      'Off-grid pan-tilt-zoom security and traffic monitoring station powered by a high-efficiency monocrystalline solar panel with integrated LiFePO4 backup, dual wireless antennas, and night illumination.',
    keyMetric: '100% Off-Grid · 24/7 PTZ & Night Vision',
    image: '/assets/aistudio/download_e8cd9ed2.jpg',
    schematicType: 'floodlight-tower',
    highlights: [
      'Self-contained solar PV + LiFePO4 battery bank eliminates trenching or grid cabling',
      'Dual high-gain wireless antennas for live remote 4G/LTE & corridor telemetry feeds',
      'Full 355° pan / 90° tilt coverage with infrared & white-light security illumination',
      'Integrates directly onto solar tower masts, traffic gantries, and warehouse poles',
    ],
    specifications: [
      { label: 'Power Architecture', value: 'Monocrystalline Solar Wing + Integrated LiFePO4 Battery' },
      { label: 'Optics & Night Vision', value: 'Full-HD PTZ · Dual IR + Warm White LED Flood Array' },
      { label: 'Connectivity', value: 'Dual-Antenna 4G LTE / GSM Wireless Telemetry' },
      { label: 'Weather Rating', value: 'IP66 Outdoor All-Weather Enclosure' },
      { label: 'Deployment Focus', value: 'Traffic Intersections, Freight Yards, Mines & Depots' },
    ],
  },
];
