import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageView = 'home' | 'catalogue' | 'portfolio' | 'contact';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

export function Navbar({ activeView, onNavigate, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#111619]/95 backdrop-blur-md border-b border-[#26323B]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center gap-2.5 text-xl font-display font-bold tracking-tight text-[#F1F5F8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#22C55E] focus-visible:outline-offset-4"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="10.5" stroke="#22C55E" strokeWidth="1.75" />
            <path d="M13 5.5L8.2 13H12L11 18.5L15.8 11H12L13 5.5Z" fill="#22C55E" />
          </svg>
          <span>Global Suntech</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9AA8B4]" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              activeView === 'home'
                ? 'text-[#F1F5F8] border-[#22C55E]'
                : 'border-transparent hover:text-[#F1F5F8]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'solutions')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#F1F5F8] transition-colors"
          >
            Solutions
          </button>
          <button
            type="button"
            onClick={() => handleNav('catalogue')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              activeView === 'catalogue'
                ? 'text-[#F1F5F8] border-[#22C55E]'
                : 'border-transparent hover:text-[#F1F5F8]'
            }`}
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleNav('portfolio')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              activeView === 'portfolio'
                ? 'text-[#F1F5F8] border-[#22C55E]'
                : 'border-transparent hover:text-[#F1F5F8]'
            }`}
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              activeView === 'contact'
                ? 'text-[#F1F5F8] border-[#22C55E]'
                : 'border-transparent hover:text-[#F1F5F8]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#07120A] bg-[#22C55E] hover:bg-[#16A34A] hover:text-white rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F1F5F8] hover:text-[#22C55E] border border-[#26323B] rounded-sm transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#171E23] border-t border-[#26323B] px-4 py-4 space-y-1">
          {(
            [
              { label: 'Home', view: 'home' as PageView },
              { label: 'Core Solutions', view: 'home' as PageView, section: 'solutions' },
              { label: 'Product Catalogue', view: 'catalogue' as PageView },
              { label: 'Project Portfolio', view: 'portfolio' as PageView },
              { label: 'Contact & Offices', view: 'contact' as PageView },
            ] as const
          ).map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNav(item.view, 'section' in item ? item.section : undefined)}
              className="w-full text-left px-3 py-3 text-base font-medium text-[#F1F5F8] hover:bg-[#1D262D] hover:text-[#22C55E] rounded-sm transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-[#07120A] bg-[#22C55E] hover:bg-[#16A34A] hover:text-white rounded-sm transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
