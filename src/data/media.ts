import brandLogoHeader from '../assets/images/brand_logo_header.png';
import heroSolarInfrastructure from '../assets/images/hero_pexels_solar.webp';
import productStreetSolar from '../assets/images/product_street_solar_light.webp';
import productSolarRobot from '../assets/images/harare_solar_traffic_clean.jpg';
import productSolarTower from '../assets/images/freight_yard_solar_towers.jpg';
import portfolioHarareCorridor from '../assets/images/portfolio_harare_corridor.webp';
import whoWeAreSolar from '../assets/images/who_we_are_solar.jpg';

import pdfSeriesSplit from '../assets/images/products/pdf_split_series.webp';
import pdfAioStreet from '../assets/images/products/pdf_aio_street.webp';
import pdfSolarTower from '../assets/images/products/pdf_solar_tower.jpg';
import pdfF3Floodlight from '../assets/images/products/pdf_f3_floodlight.webp';
import pdfItc3Controller from '../assets/images/products/pdf_itc3_controller.webp';
import pdfE100Controller from '../assets/images/products/pdf_e100_controller.webp';
import pdfSw200Controller from '../assets/images/products/pdf_sw200_controller.webp';
import pdfFuturaHeads from '../assets/images/products/pdf_futura_heads.webp';
import pdfCy322kKombi from '../assets/images/products/pdf_cy322k_kombi.webp';
import pdfClHeads from '../assets/images/products/pdf_cl_heads.webp';
import pdfCountdownRyg from '../assets/images/products/pdf_countdown_ryg.webp';
import pdfPedestrianBtn from '../assets/images/products/pdf_pedestrian_btn.webp';
import pdfTrafficPole from '../assets/images/products/pdf_traffic_pole.webp';

import supplierAtess from '../assets/images/suppliers/atess-1.webp';
import supplierSyntell from '../assets/images/suppliers/syntell.webp';
import supplierVictron from '../assets/images/suppliers/victron.webp';
import supplierJinko from '../assets/images/suppliers/jinko.webp';
import supplierSunsynk from '../assets/images/suppliers/sunsynk.webp';
import supplierDeye from '../assets/images/suppliers/deye.webp';
import supplierSwarco from '../assets/images/suppliers/swarco.webp';
import supplierFreedomWon from '../assets/images/suppliers/freedomwon.webp';
import supplierJaSolar from '../assets/images/suppliers/JA_Solar_Logo.svg';
import supplierTrinaSolar from '../assets/images/suppliers/Trina_Solar_logo.svg';
import supplierOsram from '../assets/images/suppliers/Osram_Logo.svg';
import supplierPhilips from '../assets/images/suppliers/Philips_logo_new.svg';

export const MEDIA = {
  brandLogo: brandLogoHeader,
  heroSolarInfrastructure,
  productStreetSolar,
  productSolarRobot,
  productSolarTower,
  portfolioHarareCorridor,
  ctaEngineeringTeam: whoWeAreSolar,
  pdfSeriesSplit,
  pdfAioStreet,
  pdfSolarTower,
  pdfF3Floodlight,
  pdfItc3Controller,
  pdfE100Controller,
  pdfSw200Controller,
  pdfFuturaHeads,
  pdfCy322kKombi,
  pdfClHeads,
  pdfCountdownRyg,
  pdfPedestrianBtn,
  pdfTrafficPole,
} as const;

export interface SupplierBrandLogo {
  name: string;
  src: string;
}

export const SUPPLIER_LOGOS: SupplierBrandLogo[] = [
  { name: 'ATESS', src: supplierAtess },
  { name: 'Syntell', src: supplierSyntell },
  { name: 'Victron Energy', src: supplierVictron },
  { name: 'Jinko Solar', src: supplierJinko },
  { name: 'Sunsynk', src: supplierSunsynk },
  { name: 'Deye', src: supplierDeye },
  { name: 'SWARCO', src: supplierSwarco },
  { name: 'Freedom Won', src: supplierFreedomWon },
  { name: 'JA Solar', src: supplierJaSolar },
  { name: 'Trina Solar', src: supplierTrinaSolar },
  { name: 'OSRAM', src: supplierOsram },
  { name: 'Philips', src: supplierPhilips },
];
