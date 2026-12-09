import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home, Menu, X } from 'lucide-react';
import { MEDIA } from '../data/media';

export type PageView = 'home' | 'catalogue' | 'portfolio' | 'contact' | 'privacy';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

const NAV_ITEMS: { id: string; label: string; view: PageView; section?: string }[] = [
  { id: 'home', label: 'Home', view: 'home' },
  { id: 'solutions', label: 'Solutions', view: 'home', section: 'solutions' },
  { id: 'catalogue', label: 'Catalogue', view: 'catalogue' },
  { id: 'portfolio', label: 'Portfolio', view: 'portfolio' },
  { id: 'contact', label: 'Contact', view: 'contact' },
];

export function Navbar({ activeView, onNavigate, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Global Suntech Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5C43]"
          aria-label="Global Suntech home"
        >
          <img
            src={MEDIA.brandLogo}
            alt="Global Suntech ITS and Power Systems"
            width={472}
            height={124}
            decoding="async"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line nav links with spring underline */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = item.section ? false : activeView === item.view;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.view, item.section)}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#0A5C43] font-semibold'
                    : 'text-[#55575A] hover:text-[#0A5C43]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#0A5C43]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Home & Menu Triggers */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`md:hidden inline-flex items-center justify-center rounded-md w-10 h-10 transition-colors cursor-pointer ${
              activeView === 'home'
                ? 'bg-[#0A5C43]/10 text-[#0A5C43]'
                : 'text-[#55575A] hover:bg-slate-100 hover:text-[#0A5C43]'
            }`}
            aria-label="Go to Home page"
          >
            <Home className="w-5 h-5" aria-hidden="true" />
          </button>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0A5C43] hover:bg-[#084A36] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Request a Quote
          </motion.button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-md w-11 h-11 text-[#0A5C43] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.view, item.section)}
                  className="w-full text-left rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 hover:text-[#0A5C43] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="mt-3 w-full rounded-md bg-[#0A5C43] hover:bg-[#084A36] px-4 py-3 text-center text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
