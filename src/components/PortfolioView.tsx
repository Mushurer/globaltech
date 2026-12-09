import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileDown, MapPin } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { ProductSchematic } from './ProductSchematic';
import { MotionReveal } from './MotionReveal';
import { MEDIA } from '../data/media';
import { downloadVerifiedPdf } from '../utils/downloadPdf';

interface PortfolioViewProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenQuote: (subject?: string) => void;
}

export function PortfolioView({ onSelectProject, onOpenQuote }: PortfolioViewProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');

  const projects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-white min-h-[75vh] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#55575A] tracking-wide">
                Our Track Record
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A5C43]">
                Engineering Portfolio &amp; Deployments
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Commissioned solar traffic corridors, municipal street lighting, high mast industrial towers, and megawatt-scale photovoltaic feasibility studies across Zimbabwe.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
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
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-[#F4F7F6] hover:bg-slate-100 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0A5C43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-[#0A5C43]" />
                <span>Download PDF Portfolio</span>
              </a>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenQuote('New Project Consultation')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A5C43] hover:bg-[#084A36] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </MotionReveal>

        {/* Summary Strip */}
        <MotionReveal delay={0.05}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl bg-[#F4F7F6] border border-slate-200 p-6">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A5C43] tabular-nums">
                40+
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Smart Signal Junctions</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A5C43] tabular-nums">
                1.2 MW
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Installed Commercial PV</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D7354] tabular-nums">
                17.5 MW
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Utility Feasibility Studies</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A5C43] tabular-nums">
                80,000 lm
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Tower Mast Output Class</div>
            </div>
          </div>
        </MotionReveal>

        {/* Filter Bar */}
        <div
          className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
          role="tablist"
          aria-label="Portfolio Categories"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-700 hover:text-[#0A5C43]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterActive"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#0A5C43]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:border-[#0D7354]/40 hover:shadow-lg"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-100 block text-left cursor-pointer"
                  aria-label={`Inspect case study for ${project.title}`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  ) : (
                    <ProductSchematic
                      type={
                        project.category === 'solar-robots'
                          ? 'controller-cabinet'
                          : project.category === 'solar-towers'
                          ? 'floodlight-tower'
                          : 'street-aio'
                      }
                      className="w-full h-full border-b-0"
                    />
                  )}
                  <div className="absolute bottom-3 right-3 rounded-md bg-[#062E22]/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                    {project.capacityOrScale}
                  </div>
                </button>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#55575A]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A5C43]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A5C43]">
                    {project.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-display text-lg font-extrabold text-[#0A5C43] tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-slate-500">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 mt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C43] hover:text-[#0D7354] transition-colors cursor-pointer"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-500">{project.capacityOrScale}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
