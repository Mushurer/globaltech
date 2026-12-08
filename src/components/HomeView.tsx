import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Cpu,
  Headset,
  Lightbulb,
  ShieldCheck,
  Sun,
  TowerControl,
  TrafficCone,
  Wrench,
  Zap,
} from 'lucide-react';
import { MEDIA } from '../data/media';
import type { CatalogueCategory } from '../data/catalogue';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolio';
import type { PageView } from './Navbar';
import { OfficeLocationMap } from './OfficeLocationMap';
import { MotionReveal } from './MotionReveal';

interface HomeViewProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectCatalogueCategory: (category: CatalogueCategory) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenQuote: (subject?: string) => void;
}

const CAPABILITIES = [
  {
    title: 'Street Solar Lights',
    description: 'AIO & SP/SY/SH roadways up to 18,000 lm with LiFePO4.',
    icon: Lightbulb,
    category: 'street-solar' as CatalogueCategory,
  },
  {
    title: 'Solar Robots (Traffic)',
    description: 'Off-grid adaptive traffic signals & 300 mm LED heads.',
    icon: TrafficCone,
    category: 'solar-robots' as CatalogueCategory,
  },
  {
    title: 'Solar Tower Lights',
    description: 'High-mast & F3 floodlights up to 80,000 lm IP66.',
    icon: TowerControl,
    category: 'solar-towers' as CatalogueCategory,
  },
  {
    title: 'Signal Controllers',
    description: 'SWARCO ITC-3, E100 & SW200 corridor automation.',
    icon: Cpu,
    category: 'solar-robots' as CatalogueCategory,
  },
  {
    title: 'Commercial PV',
    description: 'Turnkey 50 kW to 10 MW industrial solar engineering.',
    icon: Sun,
    category: 'all' as CatalogueCategory,
  },
];

const FIRST_PAGE_PILLARS = [
  {
    id: 'street-solar' as CatalogueCategory,
    title: 'Street Solar Lights',
    models: 'AIO-40 to AIO-150 · SP / SY / SH Series',
    metric: '4,000–18,000 lm · 5–7 Rainy Days',
    summary:
      'All-in-one and modular split solar streetlights with Grade A LiFePO4 batteries, MPPT charging, and 160 lm/W monocrystalline optics.',
    image: MEDIA.productStreetSolar,
    cta: 'Browse Street Solar',
  },
  {
    id: 'solar-robots' as CatalogueCategory,
    title: 'Solar Robots & Traffic Systems',
    models: 'ITC-3 · E100 · SW200 · Futura 200/300 mm',
    metric: '100% Off-Grid · EN 12368 Optics',
    summary:
      'Solar-powered adaptive traffic signals ("solar robots") engineered in partnership with SWARCO Denmark to eliminate intersection load-shedding blackouts.',
    image: MEDIA.productSolarRobot,
    cta: 'Browse Solar Robots',
  },
  {
    id: 'solar-towers' as CatalogueCategory,
    title: 'Solar Tower Lights',
    models: 'Mobile Telescopic Mast · ST-F3-400W / 480W',
    metric: 'Up to 80,000 lm · IP66 · 20 kV Surge',
    summary:
      'Autonomous high-mast solar floodlight towers and die-cast ADC12 area luminaires delivering silent, zero-diesel illumination for mines and freight yards.',
    image: MEDIA.productSolarTower,
    cta: 'Browse Solar Towers',
  },
];

interface MetricItem {
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  showOnMobile: boolean;
}

const METRICS: MetricItem[] = [
  { target: 40, decimals: 0, suffix: '+', label: 'Harare Smart Junctions', showOnMobile: true },
  { target: 17.5, decimals: 1, suffix: ' MW+', label: 'Utility PV Feasibility', showOnMobile: true },
  { target: 160, decimals: 0, suffix: ' lm/W', label: 'Peak LED Efficacy', showOnMobile: false },
  { target: 7, decimals: 0, prefix: '5–', suffix: ' Days', label: 'Rainy-Day Autonomy', showOnMobile: false },
  { target: 100, decimals: 0, suffix: '%', label: 'Load-Shedding Uptime', showOnMobile: true },
];

function CountUpValue({
  item,
  start,
}: {
  item: MetricItem;
  start: boolean;
}) {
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
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic settling curve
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
    item.decimals > 0
      ? current.toFixed(item.decimals)
      : Math.round(current).toString();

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
    icon: Compass,
    title: 'Site Audit',
    desc: 'Solar irradiance, traffic flow & structural pole survey.',
  },
  {
    icon: ClipboardCheck,
    title: 'Engineering',
    desc: 'Software pole analysis, LiFePO4 sizing & optical layout.',
  },
  {
    icon: Wrench,
    title: 'Installation',
    desc: 'Galvanized erection, ITC-3 commissioning & load testing.',
  },
  {
    icon: Headset,
    title: 'Support',
    desc: 'Remote NTCIP diagnostics, maintenance & 3-year warranty.',
  },
];

const PARTNERS = [
  'SWARCO Denmark',
  'City of Harare',
  'Bestpork (Pvt) Ltd',
  'Allied Timbers',
  'Discovery Coin',
  'The Villa Estate',
  'Energy & Power',
  'Global Sun Energy',
];

export function HomeView({
  onNavigate,
  onSelectCatalogueCategory,
  onSelectProject,
  onOpenQuote,
}: HomeViewProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 4);
  const metricsRef = useRef<HTMLElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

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
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#0D1317]">
        <img
          src={MEDIA.heroSolarInfrastructure}
          alt="Global Suntech solar engineer inspecting high-efficiency commercial photovoltaic panels"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090F13]/78 via-[#090F13]/45 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-6"
          >
            <h1
              className="font-display font-extrabold tracking-tight leading-[0.98] text-white text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
            >
              Solar Power &amp; Smart Traffic.
              <span className="block text-[#4ADE80] mt-1">Built for Resilience.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl drop-shadow-[0_1px_10px_rgba(0,0,0,0.7)]">
              Global Suntech delivers street solar lights, solar traffic robots, and high-mast solar tower lighting engineered in Harare for continuous off-grid performance.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('catalogue')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#07120A] bg-[#22C55E] hover:bg-[#16A34A] hover:text-white rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1014]/55 hover:bg-[#0B1014]/80 border border-white/40 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-[2px]"
              >
                <span>View Portfolio</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE INFRASTRUCTURE CAPABILITIES STRIP (Full-Bleed Continuous Left-to-Right Loop) */}
      <section
        id="solutions"
        className="w-full bg-white border-b border-slate-200 overflow-hidden"
        aria-label="Core Solar and Traffic Divisions"
      >
        <div className="marquee-wrapper relative w-full overflow-hidden">
          <div className="animate-marquee-ltr">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                className="flex items-stretch divide-x divide-slate-200 border-r border-slate-200 shrink-0"
                aria-hidden={loopIndex === 1 ? true : undefined}
              >
                {CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <button
                      key={`${loopIndex}-${cap.title}`}
                      type="button"
                      tabIndex={loopIndex === 1 ? -1 : 0}
                      onClick={() =>
                        cap.title === 'Commercial PV'
                          ? onNavigate('portfolio')
                          : onSelectCatalogueCategory(cap.category)
                      }
                      className="group text-left w-[260px] sm:w-[300px] lg:w-[20vw] lg:min-w-[260px] py-6 px-6 hover:bg-slate-50 transition-colors flex flex-col justify-between gap-3 shrink-0 cursor-pointer"
                    >
                      <Icon className="w-6 h-6 text-[#15803D] stroke-[1.75]" />
                      <div>
                        <h3 className="text-base font-display font-bold tracking-tight text-slate-900 group-hover:text-[#15803D] transition-colors whitespace-nowrap">
                          {cap.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {cap.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FIRST-PAGE PRIORITY SHOWCASE: STREET SOLAR, SOLAR ROBOTS & SOLAR TOWERS */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900">
                  Flagship Solar &amp; Signal Systems
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                  Purpose-built hardware engineered for municipal roadways, smart intersections, and industrial sites across Southern Africa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('catalogue')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Full Technical Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIRST_PAGE_PILLARS.map((pillar, index) => (
              <MotionReveal key={pillar.id} delay={index * 0.08} className="flex">
                <article className="group bg-white border border-slate-200 hover:border-[#15803D] transition-colors flex flex-col justify-between w-full">
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <div className="text-xs font-mono font-bold text-slate-600 tabular-nums">
                        {pillar.metric}
                      </div>
                      <h3 className="text-2xl font-display font-bold tracking-tight text-slate-900">
                        {pillar.title}
                      </h3>
                      <div className="text-xs text-slate-500 font-medium">
                        {pillar.models}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed pt-1">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-slate-100 mt-2">
                    <button
                      type="button"
                      onClick={() => onSelectCatalogueCategory(pillar.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition-colors cursor-pointer"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(pillar.title)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      Get Pricing
                    </button>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORPORATE RELIABILITY ACCENT BAND */}
      <section className="bg-[#15803D] text-white">
        <MotionReveal direction="none">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <ShieldCheck className="w-8 h-8 shrink-0 stroke-[2]" aria-hidden="true" />
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                <h2 className="text-2xl font-display font-extrabold tracking-tight whitespace-nowrap">
                  Off-Grid Reliability. Always.
                </h2>
                <p className="text-sm font-medium text-emerald-50 max-w-xl">
                  Engineered for continuous load-shedding resilience using Grade A LiFePO4 storage, monocrystalline PV arrays, and EN 12368 certified optics.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Engineering Standards & Tender Specification')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide text-slate-900 bg-white hover:bg-slate-100 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Technical Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </MotionReveal>
      </section>

      {/* 5. QUANTIFIED IMPACT METRICS STRIP (1 Row: 3 on Mobile, 5 on Desktop + Count-Up on Scroll) */}
      <section ref={metricsRef} className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-3 md:grid-cols-5 divide-x divide-slate-200">
            {METRICS.map((item) => (
              <div
                key={item.label}
                className={`${
                  item.showOnMobile ? 'block' : 'hidden md:block'
                } px-2 sm:px-4 lg:px-6 text-center`}
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-[#15803D] tabular-nums whitespace-nowrap">
                  <CountUpValue item={item} start={metricsVisible} />
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-600 mt-1 tracking-wide leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS (REDESIGNED PORTFOLIO PREVIEW) */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900">
                  Featured Projects
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Verified municipal traffic intersections, roadway solar rollouts, and industrial PV plants.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProjects.map((project, index) => (
              <MotionReveal key={project.id} delay={index * 0.07} className="flex">
                <article className="bg-white border border-slate-200 hover:border-[#15803D] transition-colors flex flex-col justify-between w-full">
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="text-lg font-display font-bold tracking-tight text-slate-900 leading-snug">
                        {project.title}
                      </h3>
                      <div className="text-xs text-slate-500">
                        <span>{project.location}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-slate-600 font-bold">{project.capacityOrScale}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed pt-1 line-clamp-3">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#166534] transition-colors cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS (Crisp White) */}
      <section id="process" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900 mb-10">
              Our Engineering Process
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <MotionReveal key={step.title} delay={index * 0.08}>
                  <div className="relative flex items-start gap-4">
                    <Icon
                      className="w-8 h-8 shrink-0 text-[#15803D] stroke-[1.75] mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1 pr-4">
                      <h3 className="text-xl font-display font-bold tracking-tight text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                    {index < PROCESS_STEPS.length - 1 && (
                      <ChevronRight
                        className="hidden lg:block w-5 h-5 text-slate-300 absolute right-0 top-2"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. TRUSTED BY INDUSTRY LEADERS & PROOF */}
      <section className="bg-[#F8FAFC] py-16 border-b border-slate-200 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900">
                  Trusted by Industry &amp; Municipal Leaders
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Delivering off-grid traffic automation, roadway solar lighting, and megawatt-scale PV engineering across Zimbabwe.
                </p>
              </div>

              <div className="lg:col-span-7">
                <figure className="p-6 sm:p-7 bg-white border border-slate-200 space-y-4">
                  <Zap className="w-6 h-6 text-[#15803D]" aria-hidden="true" />
                  <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed">
                    &ldquo;Transitioning our arterial intersections to Global Suntech solar traffic controllers eliminated grid-outage blackouts across peak commuter hours and cut corridor wait times measurably within the first month.&rdquo;
                  </blockquote>
                  <figcaption className="pt-2 border-t border-slate-200 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">Engineer T. Chikwanda</span>
                    <span aria-hidden="true"> · </span>
                    <span>Municipal Traffic Infrastructure Lead, Harare</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </MotionReveal>

          {/* Desktop: Single 8-column Row */}
          <div className="hidden lg:grid lg:grid-cols-8 gap-2.5">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="px-2.5 py-4 bg-white border border-slate-200 text-center text-xs font-semibold text-slate-700 tracking-wide flex items-center justify-center whitespace-nowrap"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet: Single-row Left-to-Right Continuous Loop */}
        <div className="lg:hidden mt-8 marquee-wrapper relative w-full overflow-hidden">
          <div className="animate-marquee-ltr">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                className="flex items-stretch gap-3 pr-3 shrink-0"
                aria-hidden={loopIndex === 1 ? true : undefined}
              >
                {PARTNERS.map((partner) => (
                  <div
                    key={`${loopIndex}-${partner}`}
                    className="px-5 py-3.5 bg-white border border-slate-200 text-center text-xs font-semibold text-slate-700 tracking-wide flex items-center justify-center whitespace-nowrap shrink-0"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PORTRAIT CTA BANNER */}
      <section className="relative overflow-hidden bg-[#0D1317] border-b border-[#26323B]">
        <img
          src={MEDIA.ctaEngineeringTeam}
          alt="Global Suntech solar technicians installing commercial rooftop PV arrays"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1014]/88 via-[#0B1014]/55 to-[#0B1014]/15"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <MotionReveal>
            <div className="max-w-xl space-y-4">
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Power Your Corridors. Built to Last.
              </h2>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
                Partner with our Harare engineering team in Workington and Bluffhill for street solar photometric sizing, smart robot intersection upgrades, or high-mast solar tower supply.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#07120A] bg-[#22C55E] hover:bg-[#16A34A] hover:text-white rounded-sm transition-colors cursor-pointer"
                >
                  <span>Request Engineering Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 10. HARARE OFFICE LOCATIONS & INTERACTIVE MAP */}
      <MotionReveal>
        <OfficeLocationMap />
      </MotionReveal>
    </div>
  );
}
