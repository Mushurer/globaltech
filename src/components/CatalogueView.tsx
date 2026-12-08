import { useState, useMemo } from 'react';
import { ArrowRight, FileDown, Search } from 'lucide-react';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  type CatalogueCategory,
  type CatalogueProduct,
} from '../data/catalogue';
import { ProductSchematic } from './ProductSchematic';
import { MotionReveal } from './MotionReveal';

interface CatalogueViewProps {
  activeCategory: CatalogueCategory;
  onSelectCategory: (cat: CatalogueCategory) => void;
  onSelectProduct: (product: CatalogueProduct) => void;
  onOpenQuote: (subject?: string) => void;
}

export function CatalogueView({
  activeCategory,
  onSelectCategory,
  onSelectProduct,
  onOpenQuote,
}: CatalogueViewProps) {
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.seriesCode.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="bg-white min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-slate-900">
                Lighting &amp; Traffic Product Catalogue
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Full technical specifications for Global Suntech street solar lights, adaptive solar traffic controllers, EN 12368 signal heads, countdown timers, pedestrian crossings, poles, and high-mast solar tower floodlights.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/assets/aistudio/Global_Suntech___Lighting_Product_Catalogue_62bcb768.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-slate-700 bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-3.5 h-3.5 text-[#0A5C43]" />
                <span>Download PDF Catalogue</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote('Full Product Catalogue Tender Pack')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Bulk Tender Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </MotionReveal>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-slate-200 rounded-sm"
            role="tablist"
            aria-label="Catalogue Categories"
          >
            {CATALOGUE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => onSelectCategory(cat.id)}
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter e.g. AIO-120, ITC-3, F3..."
              aria-label="Filter catalogue products"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0A5C43] focus:outline-none text-slate-900 rounded-sm"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-[#F8FAFC] border border-slate-200 space-y-3">
            <p className="text-base font-medium text-slate-900">
              No products matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onSelectCategory('all');
              }}
              className="text-sm font-semibold text-[#0A5C43] hover:text-[#084A36] cursor-pointer"
            >
              Reset catalogue filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <MotionReveal key={product.id} delay={Math.min(index * 0.06, 0.24)} className="flex">
                <article className="bg-white border border-slate-200 hover:border-[#0A5C43] transition-colors flex flex-col justify-between w-full">
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-white border-b border-slate-200 flex items-center justify-center">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${
                            product.id === 'solar-tower-mobile-mast' ? 'object-cover' : 'object-contain p-2'
                          }`}
                        />
                      ) : (
                        <ProductSchematic
                          type={product.schematicType}
                          className="w-full h-full border-b-0"
                        />
                      )}
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-bold text-slate-600 tabular-nums">
                          {product.keyMetric}
                        </span>
                      </div>

                      <h2 className="text-2xl font-display font-bold tracking-tight text-slate-900">
                        {product.name}
                      </h2>
                      <div className="text-xs font-mono font-medium text-[#0A5C43]">
                        {product.seriesCode}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed pt-1">
                        {product.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C43] hover:text-[#084A36] transition-colors cursor-pointer"
                    >
                      <span>View Datasheet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`${product.name} (${product.seriesCode})`)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
