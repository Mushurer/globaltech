import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import type { PageView } from './Navbar';
import type { CatalogueCategory } from '../data/catalogue';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectCatalogueCategory: (category: CatalogueCategory) => void;
  onOpenQuote: (subject?: string) => void;
}

export function Footer({
  onNavigate,
  onSelectCatalogueCategory,
  onOpenQuote,
}: FooterProps) {
  return (
    <footer className="bg-[#0B0F12] border-t border-[#26323B] text-[#9AA8B4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand summary */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xl font-display font-bold tracking-tight text-[#F1F5F8]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10.5" stroke="#22C55E" strokeWidth="1.75" />
                <path d="M13 5.5L8.2 13H12L11 18.5L15.8 11H12L13 5.5Z" fill="#22C55E" />
              </svg>
              <span>Global Suntech</span>
            </div>
            <p className="text-sm leading-relaxed text-[#8C9BA8] max-w-xs">
              ITS and Power Systems engineered for off-grid resilience across Zimbabwe and Southern Africa. Smart signals, street solar, and industrial PV.
            </p>
            <p className="text-xs text-[#6B7A88]">
              Smart Signals. Everyday.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#F1F5F8] tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogue')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Product Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Project Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'process')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Engineering Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Contact &amp; Offices
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold text-[#F1F5F8] tracking-wide mb-4">
              Core Systems
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('street-solar')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Street Solar Lights (AIO &amp; Split)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('solar-robots')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Solar Robots &amp; ITC-3 Signals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('solar-towers')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Solar Tower &amp; F3 Floodlights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Commercial &amp; Utility PV Plants
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold text-[#F1F5F8] tracking-wide mb-4">
              Harare Offices
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
              <span>63 Douglas Road, Workington &amp; Faber Road, Bluffhill, Harare</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#22C55E] shrink-0" />
              <a href="tel:+263712421953" className="hover:text-[#F1F5F8] tabular-nums">
                +263 712 421 953
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#22C55E] shrink-0" />
              <a href="mailto:sales@globalsuntech-zw.com" className="hover:text-[#F1F5F8]">
                sales@globalsuntech-zw.com
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#22C55E] hover:text-[#4ADE80] transition-colors cursor-pointer"
              >
                <span>Request Engineering Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1D262D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7A88]">
          <p>© {new Date().getFullYear()} Global Suntech (globalzw-itech.com). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>EN 12368 &amp; IEC Compliant Systems</span>
            <span aria-hidden="true">·</span>
            <span>Harare, Zimbabwe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
