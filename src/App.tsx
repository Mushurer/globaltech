import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar, type PageView } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { ProductModal } from './components/ProductModal';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import { ScrollProgressBar } from './components/MotionReveal';
import type { CatalogueCategory, CatalogueProduct } from './data/catalogue';
import type { PortfolioProject } from './data/portfolio';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const VIEW_SEO: Record<PageView, { title: string; description: string }> = {
  home: {
    title: 'Global Suntech | Solar Street Lights & Traffic Robots ZW',
    description:
      'Global Suntech supplies street solar lights (AIO-40 to 150), solar traffic robots (SWARCO ITC-3), and 80,000 lm solar tower lights across Zimbabwe & Southern Africa.',
  },
  catalogue: {
    title: 'Product Catalogue | Global Suntech Solar & Traffic Systems',
    description:
      'Explore technical datasheets for Global Suntech AIO and split solar streetlights, SWARCO ITC-3 / E100 / SW200 traffic robots, EN 12368 heads, and F3 tower floodlights.',
  },
  portfolio: {
    title: 'Portfolio | Global Suntech Zimbabwe Solar & ITS Projects',
    description:
      'Commissioned Harare smart traffic corridors (40+ junctions), Best Pork 800 kW PV plant, The Villa 300 kW microgrid, and 17.5+ MW utility feasibility studies.',
  },
  contact: {
    title: 'Contact Harare Offices | Global Suntech Zimbabwe',
    description:
      'Visit Global Suntech at 63 Douglas Road, Workington & Faber Road, Bluffhill, Harare, or call +263 712 421 953 for solar street lighting and traffic tenders.',
  },
};

function getViewFromHash(): PageView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'catalogue') return 'catalogue';
  if (hash === 'portfolio') return 'portfolio';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(() => getViewFromHash());
  const [catalogueCategory, setCatalogueCategory] = useState<CatalogueCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<CatalogueProduct | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const seo = VIEW_SEO[activeView];
    document.title = seo.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', seo.description);
    }

    const baseUrl = window.location.origin + window.location.pathname;
    const viewUrl = activeView === 'home' ? baseUrl : `${baseUrl}#${activeView}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', viewUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', viewUrl);
    }
  }, [activeView]);

  useEffect(() => {
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleNavigate = (view: PageView, sectionId?: string) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCatalogueCategory = (category: CatalogueCategory) => {
    setCatalogueCategory(category);
    handleNavigate('catalogue');
  };

  const handleOpenQuote = (subject = '') => {
    setQuoteSubject(subject);
    setQuoteOpen(true);
  };

  const appShell = (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <ScrollProgressBar />

        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          onOpenQuote={handleOpenQuote}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {activeView === 'home' && (
                <HomeView
                  onNavigate={handleNavigate}
                  onSelectCatalogueCategory={handleSelectCatalogueCategory}
                  onSelectProject={setSelectedProject}
                  onOpenQuote={handleOpenQuote}
                />
              )}

              {activeView === 'catalogue' && (
                <CatalogueView
                  activeCategory={catalogueCategory}
                  onSelectCategory={setCatalogueCategory}
                  onSelectProduct={setSelectedProduct}
                  onOpenQuote={handleOpenQuote}
                />
              )}

              {activeView === 'portfolio' && (
                <PortfolioView
                  onSelectProject={setSelectedProject}
                  onOpenQuote={handleOpenQuote}
                />
              )}

              {activeView === 'contact' && (
                <ContactView onOpenQuote={handleOpenQuote} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSelectCatalogueCategory={handleSelectCatalogueCategory}
          onOpenQuote={handleOpenQuote}
        />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestQuote={handleOpenQuote}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestQuote={handleOpenQuote}
        />

        <QuoteModal
          isOpen={quoteOpen}
          initialSubject={quoteSubject}
          onClose={() => setQuoteOpen(false)}
        />
      </div>
    </MotionConfig>
  );

  if (!MAPS_API_KEY) {
    return appShell;
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      language="en"
      region="ZW"
    >
      {appShell}
    </APIProvider>
  );
}
