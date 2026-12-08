import { useEffect, useState } from 'react';
import { Navbar, type PageView } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { ProductModal } from './components/ProductModal';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import type { CatalogueCategory, CatalogueProduct } from './data/catalogue';
import type { PortfolioProject } from './data/portfolio';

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

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      <main className="flex-1">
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
  );
}
