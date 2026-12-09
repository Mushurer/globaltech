import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar, type PageView } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { PrivacyView } from './components/PrivacyView';
import { ProductModal } from './components/ProductModal';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScrollProgressBar } from './components/MotionReveal';
import type { CatalogueCategory, CatalogueProduct } from './data/catalogue';
import type { PortfolioProject } from './data/portfolio';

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
  privacy: {
    title: 'Privacy Policy | Global Suntech Zimbabwe',
    description:
      'Privacy Policy for Global Suntech Zimbabwe covering quote request data, engineering project inquiries, and Harare contact details.',
  },
};

function getViewFromLocation(): PageView {
  const params = new URLSearchParams(window.location.search);
  const section = params.get('section')?.toLowerCase();
  if (section === 'catalogue' || section === 'portfolio' || section === 'contact' || section === 'privacy') {
    return section;
  }

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path === 'catalogue' || path === 'portfolio' || path === 'contact' || path === 'privacy') {
    return path;
  }

  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'catalogue') return 'catalogue';
  if (hash === 'portfolio') return 'portfolio';
  if (hash === 'contact') return 'contact';
  if (hash === 'privacy') return 'privacy';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(() => getViewFromLocation());
  const [catalogueCategory, setCatalogueCategory] = useState<CatalogueCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<CatalogueProduct | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');

  useEffect(() => {
    const onLocationChange = () => {
      setActiveView(getViewFromLocation());
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const seo = VIEW_SEO[activeView];
    document.title = seo.title;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);

    const baseUrl = window.location.origin + window.location.pathname;
    const viewUrl = activeView === 'home' ? baseUrl : `${baseUrl}?section=${activeView}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', viewUrl);
    }
    setMetaContent('meta[property="og:url"]', viewUrl);
  }, [activeView]);

  const handleNavigate = (view: PageView, sectionId?: string) => {
    setActiveView(view);
    const targetUrl =
      view === 'home'
        ? sectionId
          ? `${window.location.pathname}#${sectionId}`
          : window.location.pathname
        : `${window.location.pathname}?section=${view}`;
    if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <ScrollProgressBar />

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
                  onSelectProduct={setSelectedProduct}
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

              {activeView === 'privacy' && (
                <PrivacyView
                  onNavigate={handleNavigate}
                  onOpenQuote={handleOpenQuote}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSelectCatalogueCategory={handleSelectCatalogueCategory}
          onOpenQuote={handleOpenQuote}
        />

        <WhatsAppButton />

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
}
