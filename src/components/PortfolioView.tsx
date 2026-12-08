import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { ProductSchematic } from './ProductSchematic';
import { MotionReveal } from './MotionReveal';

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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-slate-900">
                Engineering Portfolio &amp; Deployments
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Commissioned solar traffic corridors, municipal street lighting, high-mast industrial towers, and megawatt-scale photovoltaic feasibility studies across Zimbabwe.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote('New Project Consultation')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Project Inquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </MotionReveal>

        {/* Summary Strip */}
        <MotionReveal delay={0.05}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#F8FAFC] border border-slate-200 p-6">
            <div>
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#0A5C43] tabular-nums">
                40+
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Smart Signal Junctions</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#0A5C43] tabular-nums">
                1.2 MW
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Installed Commercial PV</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-600 tabular-nums">
                17.5 MW
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Utility Feasibility Studies</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tabular-nums">
                80,000 lm
              </div>
              <div className="text-xs text-slate-600 mt-0.5">Tower Mast Output Class</div>
            </div>
          </div>
        </MotionReveal>

        {/* Filter Bar */}
        <div
          className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-slate-200 rounded-sm"
          role="tablist"
          aria-label="Portfolio Categories"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0A5C43] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <MotionReveal key={project.id} delay={Math.min(index * 0.06, 0.24)} className="flex">
              <article className="bg-white border border-slate-200 hover:border-[#0A5C43] transition-colors flex flex-col justify-between w-full">
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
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
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0A5C43] font-semibold">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h2 className="text-2xl font-display font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h2>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-lg font-display font-bold text-slate-600 tabular-nums">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-slate-500">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C43] hover:text-[#084A36] transition-colors cursor-pointer"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-slate-500">{project.capacityOrScale}</span>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
