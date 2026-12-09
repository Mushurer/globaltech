import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FileDown,
  Headset,
  Lightbulb,
  MapPin,
  Search,
  ShieldCheck,
  TowerControl,
  TrafficCone,
  Wrench,
  Zap,
} from 'lucide-react';
import { MEDIA, SUPPLIER_LOGOS } from '../data/media';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  type CatalogueCategory,
  type CatalogueProduct,
} from '../data/catalogue';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolio';
import type { PageView } from './Navbar';
import { OfficeLocationMap } from './OfficeLocationMap';
import { MotionReveal } from './MotionReveal';
import { ProductSchematic } from './ProductSchematic';
import { downloadVerifiedPdf } from '../utils/downloadPdf';

interface HomeViewProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectCatalogueCategory: (category: CatalogueCategory) => void;
  onSelectProduct: (product: CatalogueProduct) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenQuote: (subject?: string) => void;
}

const HERO_PILLARS = [
  {
    title: 'Street Solar Lights',
    subtitle: 'AIO & Split luminaires up to 18,000 lm',
    icon: Lightbulb,
    category: 'street-solar' as CatalogueCategory,
  },
  {
    title: 'Solar Traffic Robots',
    subtitle: 'Off-grid ITC-3 & E100 smart corridors',
    icon: TrafficCone,
    category: 'solar-robots' as CatalogueCategory,
  },
  {
    title: 'Solar Tower Lights',
    subtitle: 'High mast F3 floodlights up to 80,000 lm',
    icon: TowerControl,
    category: 'solar-towers' as CatalogueCategory,
  },
];

interface MetricItem {
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
}

const ABOUT_METRICS: MetricItem[] = [
  { target: 40, decimals: 0, suffix: '+', label: 'Harare Smart Junctions' },
  { target: 17.5, decimals: 1, suffix: ' MW+', label: 'Utility PV Studies' },
  { target: 160, decimals: 0, suffix: ' lm/W', label: 'Peak LED Efficacy' },
];

function CountUpValue({ item, start }: { item: MetricItem; start: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCurrent(item.target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(item.target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCurrent(item.target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [start, item.target]);

  const formatted =
    item.decimals > 0 ? current.toFixed(item.decimals) : Math.round(current).toString();

  return (
    <span>
      {item.prefix ?? ''}
      {formatted}
      {item.suffix}
    </span>
  );
}

const PROCESS_STEPS = [
  {
    number: '01',
    icon: Compass,
    title: 'Site Audit & Irradiance Survey',
    desc: 'Solar horizon shading assessment, junction traffic volume logging, and structural pole soil checks.',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Optical & Battery Engineering',
    desc: 'Photometric pole spacing calculations, 5 to 7 day LiFePO4 autonomy sizing, and EN 12368 signal timing.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Civil Erection & Commissioning',
    desc: 'Hot-dip galvanized mast installation, ITC-3/E100 cabinet wiring, inductive loop calibration, and load tests.',
  },
  {
    number: '04',
    icon: Headset,
    title: 'Telematics & Field Support',
    desc: 'Remote NTCIP/GSM fault diagnostics, preventative battery health checks, and Harare-based field servicing.',
  },
];

const FAQS = [
  {
    question: 'How long do Global Suntech solar street lights operate during rainy weather?',
    answer:
      'Every AIO and Split street solar luminaire uses Grade A LiFePO4 battery packs coupled with high-efficiency monocrystalline PV modules and multi-peak MPPT smart dimming controllers, engineered for 5 to 7 consecutive rainy or overcast days without grid backup.',
  },
  {
    question: 'Can your solar traffic robot controllers run continuously through grid load-shedding?',
    answer:
      'Yes. Our SWARCO ITC-3, E100, and SW200 traffic signal systems operate independently on off-grid solar PV and buffered battery banks, delivering 100% intersection uptime across 40+ commissioned Harare junctions.',
  },
  {
    question: 'Do you handle both hardware supply and turnkey installation across Zimbabwe?',
    answer:
      'From our Workington engineering hub and Bluffhill offices in Harare, our crews manage full turnkey delivery covering structural pole foundations, trenchless solar tower rigging, signal phasing, and municipal handover.',
  },
  {
    question: 'Are replacement batteries, signal heads, and controller boards stocked locally?',
    answer:
      'Yes. We stock EN 12368 LED traffic signal modules, countdown timers, pedestrian push buttons, LiFePO4 packs, and modular rack cards in Harare for rapid corridor maintenance.',
  },
];

export function HomeView({
  onNavigate,
  onSelectCatalogueCategory,
  onSelectProduct,
  onSelectProject,
  onOpenQuote,
}: HomeViewProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 4);
  const heroRef = useRef<HTMLElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [solutionsCategory, setSolutionsCategory] = useState<CatalogueCategory>('all');
  const [solutionsQuery, setSolutionsQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const filteredSolutions = useMemo(() => {
    const q = solutionsQuery.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((item) => {
      const matchesCat = solutionsCategory === 'all' || item.category === solutionsCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.seriesCode.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [solutionsCategory, solutionsQuery]);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        id="top"
        className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden bg-[#0A5C43] text-white"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.img
            src={MEDIA.heroSolarInfrastructure}
            alt="Solar-powered cantilever traffic signal displaying green light beneath a mounted monocrystalline solar panel against clear blue sky"
            width={1440}
            height={810}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
            initial={{ scale: 1.03, x: '0%' }}
            animate={{
              scale: [1.03, 1.09, 1.03],
              x: ['0%', '-1.4%', '0%'],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-full w-full object-cover object-[56%_40%] sm:object-center will-change-transform"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#062E22]/45 via-[#062E22]/30 to-[#062E22]/15"
        />

        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-xl lg:max-w-[40rem]">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs sm:text-sm font-semibold tracking-wider text-white mb-3"
            >
              Solar Infrastructure &amp; Intelligent Traffic Systems
            </motion.p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Solar Power &amp; Smart Traffic.
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-slate-100"
                >
                  Built for Resilience.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-sm sm:text-base font-medium text-white leading-relaxed max-w-xl"
            >
              Global Suntech engineers street solar lights, solar traffic robots, and high mast solar tower lighting in Harare for continuous off-grid performance across Zimbabwe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-row items-center gap-2.5 sm:gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('catalogue')}
                className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-md bg-white px-3.5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#0A5C43] hover:bg-slate-100 transition-colors cursor-pointer shadow-lg shadow-[#062E22]/30 whitespace-nowrap"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('portfolio')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center rounded-md border border-white/60 bg-[#0A5C43] px-3.5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:border-white hover:bg-[#084A36] transition-colors cursor-pointer shadow-lg shadow-[#062E22]/30 whitespace-nowrap"
              >
                View Portfolio
              </motion.button>
            </motion.div>
          </div>

          {/* Clean bottom division quick links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
          >
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.button
                  key={pillar.title}
                  type="button"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => onSelectCatalogueCategory(pillar.category)}
                  className="group flex items-center gap-3 text-left cursor-pointer"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0A5C43] border border-white/25 text-white group-hover:bg-[#084A36] transition-colors shadow-md">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white leading-tight group-hover:underline underline-offset-2">
                      {pillar.title}
                    </p>
                    <p className="text-xs font-medium text-white/95 mt-0.5 leading-snug">
                      {pillar.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 2. WHO WE ARE / ENGINEERING ADVANTAGE */}
      <section id="about" className="bg-[#F4F7F6] py-16 sm:py-20 lg:py-24 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <MotionReveal className="group relative flex-1 min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-white">
                <img
                  src={MEDIA.ctaEngineeringTeam}
                  alt="High-efficiency monocrystalline solar photovoltaic panel array at dusk"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-lg bg-[#0A5C43]/92 backdrop-blur-xs px-4 py-3 text-white border border-white/10">
                  <p className="text-xs font-semibold text-slate-300">On-Site Discipline</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Turnkey solar &amp; ITS commissioning across Zimbabwe
                  </p>
                </div>
              </MotionReveal>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <MotionReveal>
                <p className="text-sm font-semibold text-[#55575A] tracking-wide">
                  Who We Are
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43] text-balance">
                  Engineered for Uninterrupted Off-Grid Performance
                </h2>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  Operating from Workington and Bluffhill in Harare, Global Suntech designs, supplies, and commissions heavy-duty solar streetlights, adaptive traffic signal robots, and high mast tower arrays.
                </p>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  In partnership with SWARCO Denmark, our installations combine Grade A LiFePO4 battery banks, EN 12368 optics, and precision structural engineering to eliminate blackout downtime.
                </p>
              </MotionReveal>

              <div
                ref={metricsRef}
                className="mt-8 grid grid-cols-3 gap-4 border-y border-slate-200 py-6"
              >
                {ABOUT_METRICS.map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-2xl sm:text-4xl font-extrabold tabular-nums text-[#0A5C43]">
                      <CountUpValue item={item} start={metricsVisible} />
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="h-full rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-[#0A5C43]">
                    <ShieldCheck className="h-4 w-4 text-[#0A5C43] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold">5 to 7 Days Rainy Autonomy</h3>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Oversized monocrystalline PV arrays and intelligent MPPT controllers sustain full night output through overcast weeks.
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="h-full rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-[#0A5C43]">
                    <Zap className="h-4 w-4 text-[#0A5C43] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold">SWARCO &amp; EN 12368</h3>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Anti-phantom optical signal lenses and adaptive controllers certified for high-volume arterial corridors.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE CATALOGUE / SOLUTIONS SHOWCASE */}
      <section id="solutions" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#55575A] tracking-wide">
              Hardware &amp; Systems
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43] text-balance">
              Solar Lighting &amp; Smart Traffic Solutions
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore technical datasheets across our integrated solar streetlights, adaptive traffic controllers, LED signal heads, and high mast tower floodlights.
            </p>
          </MotionReveal>

          {/* Segmented Filter Bar & Search */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
              role="tablist"
              aria-label="Filter Solutions Products"
            >
              {CATALOGUE_CATEGORIES.map((cat) => {
                const isActive = solutionsCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSolutionsCategory(cat.id)}
                    className={`relative rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-white' : 'text-slate-700 hover:text-[#0A5C43]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="homeSolutionsFilterActive"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#0A5C43]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={solutionsQuery}
                  onChange={(e) => setSolutionsQuery(e.target.value)}
                  placeholder="Search AIO-120, ITC-3, F3..."
                  aria-label="Search solutions products"
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#084A36] focus:outline-none focus:ring-2 focus:ring-[#084A36]/15"
                />
              </div>

              <a
                href="/assets/aistudio/Global_Suntech___Lighting_Product_Catalogue_62bcb768.pdf"
                download="Global-Suntech-Lighting-Product-Catalogue.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A5C43] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-3.5 h-3.5 text-[#0A5C43]" />
                <span>PDF Catalogue</span>
              </a>
            </div>
          </div>

          {filteredSolutions.length === 0 ? (
            <div className="p-10 text-center rounded-xl bg-[#F4F7F6] border border-slate-200 space-y-3">
              <p className="text-sm font-medium text-slate-900">
                No products matched &ldquo;{solutionsQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSolutionsQuery('');
                  setSolutionsCategory('all');
                }}
                className="text-xs font-semibold text-[#0A5C43] hover:text-[#084A36] underline underline-offset-4 cursor-pointer"
              >
                Show all solutions
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSolutions.map((product, index) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:border-[#0D7354]/40 hover:shadow-lg"
                >
                  {/* Signature top sweep accent bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-1 origin-left scale-x-0 bg-[#0A5C43] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-slate-100 flex items-center justify-center cursor-pointer"
                    aria-label={`Inspect technical datasheet for ${product.name}`}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    ) : (
                      <ProductSchematic
                        type={product.schematicType}
                        className="w-full h-full border-b-0"
                      />
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold tabular-nums text-[#0A5C43]">
                        {String(index + 1).padStart(2, '0')}. {product.categoryLabel}
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#55575A] tabular-nums">
                        {product.keyMetric}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-[#0A5C43]">
                      {product.name}
                    </h3>
                    <div className="mt-0.5 text-xs font-mono font-medium text-[#0D7354]">
                      {product.seriesCode}
                    </div>
                    <p className="mt-2.5 flex-1 text-sm text-slate-600 leading-relaxed">
                      {product.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C43] hover:text-[#0D7354] transition-colors cursor-pointer"
                      >
                        <span>Explore full specs</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(`${product.name} (${product.seriesCode})`)}
                        className="text-xs font-semibold text-[#55575A] hover:text-[#0A5C43] transition-colors cursor-pointer"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ENGINEERING PROCESS & STANDARDS (Subtle Motif Canvas) */}
      <section id="process" className="bg-brand-motif py-16 sm:py-20 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#55575A] tracking-wide">
              Our Standards
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
              Turnkey Engineering Delivery
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Disciplined design, photometric verification, and commissioning protocols built for African municipal and industrial corridors.
            </p>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: (index % 4) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:border-[#0D7354]/35 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A5C43] text-white transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0A5C43]">
                      {step.number}. {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SELECTED PROJECTS ACROSS ZIMBABWE */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <MotionReveal className="max-w-xl">
              <p className="text-sm font-semibold text-[#55575A] tracking-wide">
                Our Work
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
                Featured Deployments Across Zimbabwe
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Verified municipal solar traffic corridors, roadway lighting rollouts, industrial high mast yards, and megawatt PV studies.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={MEDIA.portfolioPdf}
                  download="Global-Suntech-Engineering-Portfolio.pdf"
                  onClick={(e) => {
                    e.preventDefault();
                    void downloadVerifiedPdf(
                      MEDIA.portfolioPdf,
                      '/assets/aistudio/Global_Suntech_Engineering_Portfolio_2026.pdf',
                      'Global-Suntech-Engineering-Portfolio.pdf'
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-[#F4F7F6] px-4 py-2.5 text-sm font-semibold text-[#0A5C43] hover:border-[#0A5C43] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-[#0A5C43]" />
                  <span>Download Portfolio PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A5C43] hover:border-[#0A5C43] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Full Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </MotionReveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:border-[#0D7354]/40 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A5C43]"
                  aria-label={`Inspect case study for ${project.title}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    )}
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-md bg-[#062E22]/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                    {project.capacityOrScale}
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#55575A]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A5C43]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#0A5C43]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm font-semibold text-[#0A5C43] hover:text-[#0D7354] transition-colors cursor-pointer"
                    >
                      View case study &amp; metrics →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORRIDOR PERFORMANCE & CERTIFIED TECHNOLOGY PARTNERS MARQUEE */}
      <section className="bg-[#F4F7F6] pt-16 border-t border-slate-200/70 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#55575A] tracking-wide">
                  Corridor Performance
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
                  Certified Global Hardware Partners
                </h2>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Delivering off-grid traffic automation, roadway solar lighting, and megawatt-scale PV engineering powered by leading global OEMs.
                </p>
              </div>

              <div className="lg:col-span-7">
                <figure className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs space-y-4">
                  <Zap className="w-6 h-6 text-[#0A5C43]" aria-hidden="true" />
                  <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed">
                    &ldquo;Transitioning arterial intersections to solar traffic controllers eliminated grid blackout downtime across peak commuter hours and cut corridor wait times measurably within the first month.&rdquo;
                  </blockquote>
                  <figcaption className="pt-3 border-t border-slate-200 text-xs text-slate-600">
                    <span className="font-semibold text-[#0A5C43]">Urban Corridor Modernization</span>
                    <span aria-hidden="true"> · </span>
                    <span>Harare Arterial Signal Network</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </MotionReveal>
        </div>

        <div className="bg-white border-y border-slate-200/80 py-4 sm:py-5">
          <div className="marquee-wrapper supplier-marquee-mask relative w-full overflow-hidden">
            <div className="animate-marquee-ltr">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0"
                  aria-hidden={loopIndex === 1 ? true : undefined}
                >
                  {SUPPLIER_LOGOS.map((brand) => (
                    <div
                      key={`${loopIndex}-${brand.name}`}
                      title={brand.name}
                      className="flex h-[46px] w-[124px] sm:h-[52px] sm:w-[144px] shrink-0 items-center justify-center bg-white px-2 py-1"
                    >
                      <img
                        src={brand.src}
                        alt={loopIndex === 0 ? brand.name : ''}
                        loading="eager"
                        decoding="async"
                        className="max-h-[30px] sm:max-h-[36px] max-w-[112px] sm:max-w-[132px] w-auto h-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="bg-white py-16 sm:py-20 border-t border-slate-200/70">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="text-center">
            <p className="text-sm font-semibold text-[#55575A] tracking-wide">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Clear answers on solar autonomy, SWARCO controller systems, and Harare project delivery.
            </p>
          </MotionReveal>

          <MotionReveal
            delay={0.08}
            className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F4F7F6]/60 overflow-hidden"
          >
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F4F7F6] cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0A5C43]">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#0A5C43]"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </MotionReveal>
        </div>
      </section>

      {/* 8. CTA BANNER WITH SHOWCASE UNIT */}
      <section className="bg-brand-motif-dark border-t border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <MotionReveal className="lg:col-span-7">
              <div className="max-w-xl space-y-4">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300">
                  Start Your Infrastructure Project
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                  Power Your Corridors. Built to Last.
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Partner with our Harare engineering team in Workington and Bluffhill for street solar photometric sizing, smart robot intersection upgrades, or high mast solar tower supply.
                </p>
                <div className="pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenQuote()}
                    className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-bold text-[#0A5C43] hover:bg-slate-100 transition-colors cursor-pointer shadow-lg shadow-[#062E22]/40"
                  >
                    <span>Request Engineering Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <div className="bg-white border border-white/15 rounded-2xl p-4 sm:p-6 shadow-xl flex items-center justify-center">
                <img
                  src="/assets/aistudio/download_e8cd9ed2.jpg"
                  alt="Solar-powered corridor surveillance camera and off-grid monitoring unit"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[300px] sm:max-h-[340px] object-contain"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 9. HARARE OFFICE LOCATIONS & INTERACTIVE MAP */}
      <MotionReveal>
        <OfficeLocationMap />
      </MotionReveal>
    </div>
  );
}
