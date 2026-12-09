import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import type { PageView } from './Navbar';
import type { CatalogueCategory } from '../data/catalogue';
import { MEDIA } from '../data/media';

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
    <footer className="bg-[#062E22] border-t border-white/10 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1.1fr_1.1fr] gap-10">
          {/* Brand summary */}
          <div className="space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center rounded-lg bg-white px-3.5 py-2 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Global Suntech home"
            >
              <img
                src={MEDIA.brandLogo}
                alt="Global Suntech ITS and Power Systems"
                width={472}
                height={124}
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-xs">
              ITS and solar power engineering across Zimbabwe and Southern Africa. Adaptive solar traffic robots, roadway lighting, and high mast industrial systems.
            </p>
            <p className="text-xs font-medium text-[#939598]">
              Smart Signals · Engineered to Last.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'solutions')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Core Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogue')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Product Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Project Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact &amp; Offices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Engineering Divisions
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('street-solar')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Street Solar Lights (AIO &amp; Split)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('solar-robots')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Solar Robots &amp; ITC-3 Signals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCatalogueCategory('solar-towers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Solar Tower &amp; F3 Floodlights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Commercial &amp; Utility PV Plants
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Harare Offices
            </h3>
            <ul className="mt-3.5 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#939598] shrink-0 mt-0.5" aria-hidden="true" />
                <span>63 Douglas Road, Workington &amp; Faber Road, Bluffhill, Harare</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#939598] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="tel:+263712421953" className="hover:text-white transition-colors tabular-nums">
                  +263 712 421 953
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#939598] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="mailto:sales@globalsuntech-zw.com" className="hover:text-white transition-colors break-all">
                  sales@globalsuntech-zw.com
                </a>
              </li>
            </ul>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-slate-200 underline underline-offset-4 transition-colors cursor-pointer"
              >
                <span>Request a Project Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Global Suntech (globalzw-itech.com). All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
            <span>EN 12368 &amp; IEC Compliant Systems</span>
            <span aria-hidden="true">·</span>
            <span>Harare, Zimbabwe</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-slate-300 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <span>
              Designed by{' '}
              <a
                href="https://cerebroanalytics.co.zw/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white underline underline-offset-2 transition-colors"
              >
                Cerebro Analytics
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
