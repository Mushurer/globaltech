import { MEDIA } from './media';

export type PortfolioCategory =
  | 'all'
  | 'solar-robots'
  | 'street-solar'
  | 'solar-towers'
  | 'utility-pv';

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  capacityOrScale: string;
  status: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  image?: string;
  featured: boolean;
}

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'solar-robots', label: 'Solar Robots & ITS' },
  { id: 'street-solar', label: 'Street Solar Lights' },
  { id: 'solar-towers', label: 'Solar Tower Lights' },
  { id: 'utility-pv', label: 'Commercial & Utility PV' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'harare-40-junctions',
    title: 'Harare Smart Traffic Corridor (40+ Junctions)',
    location: 'Harare, Zimbabwe',
    category: 'solar-robots',
    categoryLabel: 'Solar Robots & ITS',
    capacityOrScale: '40+ Upgraded Intersections',
    status: 'Commissioned',
    summary:
      'Design, supply, and commissioning of solar-powered adaptive traffic robot controllers, inductive loop detectors, and 300 mm FUTURLED signal heads across major Harare road corridors.',
    challenge:
      'Frequent grid load-shedding darkened legacy intersections, causing severe peak-hour congestion and elevated collision risk across arterial junctions.',
    outcome:
      'Continuous 24/7 off-grid signal operation with dynamic green-wave timing reduced peak corridor delays by 38% and eliminated intersection blackouts.',
    metrics: [
      { label: 'Junctions Modernized', value: '40+' },
      { label: 'Peak Delay Reduction', value: '−38%' },
      { label: 'Grid-Outage Uptime', value: '100%' },
    ],
    image: MEDIA.productSolarRobot,
    featured: true,
  },
  {
    id: 'best-pork-solar-plant',
    title: 'Best Pork 800 kW PV & 10 MW Study',
    location: 'Mashonaland, Zimbabwe',
    category: 'utility-pv',
    categoryLabel: 'Commercial & Utility PV',
    capacityOrScale: '800 kW Installed · 10 MW Feasibility',
    status: 'Operational',
    summary:
      'Turnkey industrial solar PV design and 800 kW installation supporting continuous cold-chain and processing operations, backed by a 10 MW utility expansion feasibility study.',
    challenge:
      'High daytime diesel generator expenditure and voltage instability threatened commercial refrigeration and automated processing lines.',
    outcome:
      'Delivered reliable daytime industrial solar generation cutting fossil-fuel runtime by over 65% during peak production shifts.',
    metrics: [
      { label: 'Installed PV Capacity', value: '800 kW' },
      { label: 'Feasibility Masterplan', value: '10 MW' },
      { label: 'Diesel Offset', value: '65%+' },
    ],
    image: '/assets/aistudio/SOLAR_ad6e2803.jpg',
    featured: true,
  },
  {
    id: 'workington-solar-towers',
    title: 'Industrial Logistics Yard Solar Tower Array',
    location: 'Workington, Harare',
    category: 'solar-towers',
    categoryLabel: 'Solar Tower Lights',
    capacityOrScale: '80,000 lm F3 High Mast Units',
    status: 'Operational',
    summary:
      'Deployment of autonomous high mast solar tower lights and ST-F3-480W IP66 floodlights providing uniform night perimeter visibility across heavy freight yards.',
    challenge:
      'Cabling high mast towers across active container yards required expensive trenching and incurred ongoing diesel tower maintenance costs.',
    outcome:
      'Zero-trench solar tower installation achieved full perimeter illumination up to 160 lm/W with automated microwave motion dimming.',
    metrics: [
      { label: 'Peak Flux / Unit', value: '80,000 lm' },
      { label: 'Surge Protection', value: '20 kV' },
      { label: 'Trenching Cost', value: '$0' },
    ],
    image: MEDIA.productSolarTower,
    featured: true,
  },
  {
    id: 'bluffhill-street-solar',
    title: 'Northern Corridor Street Solar Rollout',
    location: 'Bluffhill & Northern Suburbs, Harare',
    category: 'street-solar',
    categoryLabel: 'Street Solar Lights',
    capacityOrScale: 'AIO-120 & SP-200 Series',
    status: 'Commissioned',
    summary:
      'High-efficiency AIO-120 (15,000 lm) and SP-200 split solar streetlights engineered on 8 to 10 m galvanized poles with 5 to 7 days rainy-weather LiFePO4 autonomy.',
    challenge:
      'Municipal roadways required vandal-resistant, zero-grid lighting capable of running whole-night adaptive dimming through cloudy rainy seasons.',
    outcome:
      'Delivered uniform roadway lux levels across 20 to 40 m pole spacing with 2,000+ cycle Grade A LiFePO4 battery longevity.',
    metrics: [
      { label: 'Output Per Pole', value: '15,000 lm' },
      { label: 'Rainy-Day Backup', value: '5 to 7 Days' },
      { label: 'Cell Efficiency', value: '24%' },
    ],
    image: '/assets/aistudio/Dengmall_6000w_Led_Solar_Street_Light_Outdoor_Dusk_To_Dawn_Commercial_Security_fb1b478b.jpg',
    featured: true,
  },
  {
    id: 'the-villa-300kw-offgrid',
    title: 'The Villa 300 kW Off-Grid Microgrid',
    location: 'Harare, Zimbabwe',
    category: 'utility-pv',
    categoryLabel: 'Commercial & Utility PV',
    capacityOrScale: '300 kW Autonomous Off-Grid',
    status: 'Operational',
    summary:
      'Complete off-grid commercial solar photovoltaic and high-capacity battery storage microgrid engineered for uninterrupted estate power independence.',
    challenge:
      'Unreliable grid availability required a fully self-sustaining solar microgrid capable of handling peak commercial cooling and lighting loads.',
    outcome:
      'Seamless 300 kW autonomous generation and smart load dispatch delivering silent, round-the-clock power security.',
    metrics: [
      { label: 'Off-Grid Capacity', value: '300 kW' },
      { label: 'Grid Dependency', value: '0%' },
      { label: 'System Availability', value: '99.8%' },
    ],
    image: MEDIA.portfolioVillaMicrogrid,
    featured: false,
  },
  {
    id: 'allied-timbers-solar',
    title: 'Allied Timbers 2 × 50 kW Industrial Solar',
    location: 'Manicaland, Zimbabwe',
    category: 'utility-pv',
    categoryLabel: 'Commercial & Utility PV',
    capacityOrScale: '2 × 50 kW Dual Sites',
    status: 'Commissioned',
    summary:
      'Twin 50 kW commercial solar installations coupled with IP66 industrial LED area lighting for timber processing depots.',
    challenge:
      'Remote industrial depots faced steep power interruptions affecting sawmilling schedules and night yard security.',
    outcome:
      'Stabilized daytime machinery power and automated night-shift yard lighting across both regional facilities.',
    metrics: [
      { label: 'Combined Solar', value: '100 kW' },
      { label: 'Facilities Served', value: '2 Depots' },
      { label: 'LED Lifespan', value: '50,000 hrs' },
    ],
    image: MEDIA.portfolioAlliedTimbers,
    featured: false,
  },
  {
    id: 'discovery-coin-5mw',
    title: 'Discovery Coin 5 MW Solar Feasibility',
    location: 'Zimbabwe',
    category: 'utility-pv',
    categoryLabel: 'Commercial & Utility PV',
    capacityOrScale: '5 MW Utility-Scale Study',
    status: 'Feasibility Completed',
    summary:
      'Full bankable engineering feasibility study, irradiance modeling, and grid-tie structural architecture for a 5 MW utility-scale solar facility.',
    challenge:
      'Required rigorous yield simulation, land-use layout optimization, and financial ROI modeling prior to EPC procurement.',
    outcome:
      'Delivered comprehensive bankable technical dossier enabling investment-grade solar plant scoping.',
    metrics: [
      { label: 'Plant Scale', value: '5 MW' },
      { label: 'Design Standard', value: 'IEC Utility' },
      { label: 'Scope', value: 'Bankable Study' },
    ],
    image: MEDIA.portfolioDiscoveryCoin,
    featured: false,
  },
  {
    id: 'epes-2-5mw-study',
    title: 'Energy & Power 2.5 MW Solar Study',
    location: 'Zimbabwe',
    category: 'utility-pv',
    categoryLabel: 'Commercial & Utility PV',
    capacityOrScale: '2.5 MW Feasibility Study',
    status: 'Feasibility Completed',
    summary:
      'Engineering feasibility assessment and electrical load profiling for a 2.5 MW commercial solar plant for Energy & Power Engineering Solutions.',
    challenge:
      'Complex industrial demand curve required precise PV-to-storage sizing and substation interconnection design.',
    outcome:
      'Validated optimal inverter architecture and phased deployment roadmap for rapid industrial payback.',
    metrics: [
      { label: 'Study Capacity', value: '2.5 MW' },
      { label: 'Modeling', value: 'PVsyst / CAD' },
      { label: 'Phase Ready', value: 'EPC Spec' },
    ],
    image: MEDIA.portfolioEpesStudy,
    featured: false,
  },
];
