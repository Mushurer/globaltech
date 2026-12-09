import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#55575A] tracking-wide">
                Hardware Specifications
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A5C43]">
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
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-[#F4F7F6] hover:bg-slate-100 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A5C43] transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4 text-[#0A5C43]" />
                <span>Download PDF Catalogue</span>
              </a>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenQuote('Full Product Catalogue Tender Pack')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A5C43] hover:bg-[#084A36] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span>Request Bulk Tender Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </MotionReveal>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
            role="tablist"
            aria-label="Catalogue Categories"
          >
            {CATALOGUE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`relative rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-[#0A5C43]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogueFilterActive"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#0A5C43]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter e.g. AIO-120, ITC-3, F3..."
              aria-label="Filter catalogue products"
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#084A36] focus:outline-none focus:ring-2 focus:ring-[#084A36]/15"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-[#F4F7F6] border border-slate-200 space-y-3">
            <p className="text-base font-medium text-slate-900">
              No products matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onSelectCategory('all');
              }}
              className="text-sm font-semibold text-[#0A5C43] hover:text-[#0D7354] underline underline-offset-4 cursor-pointer"
            >
              Reset catalogue filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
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
                      loading="lazy"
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

                  <h2 className="mt-2 font-display text-xl font-bold text-[#0A5C43]">
                    {product.name}
                  </h2>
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
                      <span>View Datasheet</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
    </div>
  );
}
