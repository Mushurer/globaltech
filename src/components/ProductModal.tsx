import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import type { CatalogueProduct } from '../data/catalogue';
import { ProductSchematic } from './ProductSchematic';

interface ProductModalProps {
  product: CatalogueProduct | null;
  onClose: () => void;
  onRequestQuote: (productName: string) => void;
}

export function ProductModal({ product, onClose, onRequestQuote }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#062E22]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#55575A] mb-1">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-[#0A5C43]">{product.seriesCode}</span>
            </div>
            <h2 id="product-modal-title" className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#0A5C43]">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-[#0A5C43] border border-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer"
            aria-label="Close technical datasheet"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 rounded-xl border border-slate-200 bg-white overflow-hidden flex items-center justify-center min-h-[240px]">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-60 md:h-full max-h-[300px] object-contain p-3"
                />
              ) : (
                <ProductSchematic type={product.schematicType} className="h-56 md:h-full w-full border-b-0" />
              )}
            </div>

            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#0D7354]">{product.tagline}</p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{product.summary}</p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-slate-200">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#0A5C43] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Specs Table */}
          <div>
            <h3 className="text-lg font-display font-bold tracking-tight text-[#0A5C43] mb-3">
              Technical Specifications
            </h3>
            <div className="rounded-xl overflow-hidden border border-slate-200 divide-y divide-slate-200">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-2.5 text-sm bg-[#F4F7F6]/70"
                >
                  <div className="text-slate-600 font-medium">{spec.label}</div>
                  <div className="sm:col-span-2 text-slate-900 font-mono text-xs sm:text-sm tabular-nums">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Model Matrix Table */}
          {product.modelHeaders && product.modelRows && (
            <div>
              <h3 className="text-lg font-display font-bold tracking-tight text-[#0A5C43] mb-3">
                Available Models &amp; Ratings
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0A5C43] text-white text-xs uppercase tracking-wider">
                      {product.modelHeaders.map((header) => (
                        <th key={header} className="px-4 py-3 font-semibold whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {product.modelRows.map((row) => (
                      <tr key={row.model} className="hover:bg-[#F4F7F6]">
                        <td className="px-4 py-3 font-mono font-semibold text-[#0A5C43] whitespace-nowrap tabular-nums">
                          {row.model}
                        </td>
                        {row.specs.map((cell, idx) => (
                          <td key={`${row.model}-${idx}`} className="px-4 py-3 text-slate-700 font-mono text-xs sm:text-sm tabular-nums whitespace-nowrap">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Operating Modes (for AIO Streetlights) */}
          {product.operatingModes && (
            <div>
              <h3 className="text-lg font-display font-bold tracking-tight text-[#0A5C43] mb-3">
                Programmable Operating Modes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {product.operatingModes.map((m) => (
                  <div key={m.mode} className="rounded-lg p-3.5 bg-[#F4F7F6] border border-slate-200">
                    <div className="font-mono text-xs font-bold text-[#0A5C43] mb-1">
                      {m.mode}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{m.behavior}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Modal Footer CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-600">
              Need pole spacing calculations, photometric files, or bulk tender pricing?
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(`${product.name} (${product.seriesCode})`);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <span>Request Product Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
