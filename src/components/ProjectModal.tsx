import { useEffect } from 'react';
import { X, ArrowRight, FileDown } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { MEDIA } from '../data/media';
import { downloadVerifiedPdf } from '../utils/downloadPdf';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestQuote: (subject: string) => void;
}

export function ProjectModal({ project, onClose, onRequestQuote }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#062E22]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#55575A] mb-1">
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0A5C43] font-semibold">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#0A5C43]">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-[#0A5C43] border border-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {project.image && (
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-100">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-64 object-cover"
              />
            </div>
          )}

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-[#F4F7F6] p-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-xl sm:text-2xl font-display font-extrabold text-[#0A5C43] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0A5C43] mb-1">Project Overview</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{project.summary}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-1">Engineering Challenge</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{project.challenge}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0A5C43] mb-1">Delivered Outcome</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{project.outcome}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-600">
              Scale: {project.capacityOrScale}
            </span>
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
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A5C43] bg-[#F4F7F6] hover:bg-slate-100 border border-slate-300 rounded-md transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Portfolio PDF</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(`Similar deployment to ${project.title}`);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-md transition-colors cursor-pointer shadow-xs"
              >
                <span>Discuss a Similar Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
