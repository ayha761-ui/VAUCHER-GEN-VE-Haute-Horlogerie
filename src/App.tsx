import React, { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { WomensCollectionSection } from './components/WomensCollectionSection';
import { SmartWatchesSection } from './components/SmartWatchesSection';
import { ManufactureSection } from './components/ManufactureSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SupportConciergeModal } from './components/SupportConciergeModal';
import { Watch3DViewer } from './components/Watch3DViewer';
import { LogoModal } from './components/LogoModal';
import TrackingPage from './app/tracking/page';
import { Headphones } from 'lucide-react';

const FloatingConciergeLauncher: React.FC = () => {
  const { setIsSupportOpen } = useCart();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setIsSupportOpen(true)}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#121622] to-[#1a2030] hover:from-[#1a2030] hover:to-[#232b40] border border-[#caa165]/50 text-[#caa165] hover:text-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.85)] text-xs font-medium transition-all cursor-pointer"
      title={t.floatingConcierge.title}
    >
      <Headphones className="w-4 h-4 text-[#caa165]" />
      <span className="hidden sm:inline font-serif tracking-wide">{t.floatingConcierge.label}</span>
    </button>
  );
};

function getRouteFromPath(pathname: string): 'home' | 'tracking' {
  return pathname.replace(/\/+$/, '') === '/tracking' ? 'tracking' : 'home';
}

const MainAppContent: React.FC = () => {
  const { is3DModalOpen, isLogoModalOpen } = useCart();
  const [currentRoute, setCurrentRoute] = useState<'home' | 'tracking'>(() =>
    typeof window !== 'undefined' ? getRouteFromPath(window.location.pathname) : 'home'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: 'home' | 'tracking', hash?: string) => {
    const targetUrl = route === 'tracking' ? '/tracking' : hash ? `/${hash}` : '/';
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (route === 'tracking') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#08090c] text-[#f3f4f6] max-w-full overflow-x-clip">
      <Navbar currentRoute={currentRoute} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentRoute === 'tracking' ? (
          <TrackingPage onNavigateHome={() => navigateTo('home')} />
        ) : (
          <>
            <Hero />
            <ProductGrid />
            <WomensCollectionSection />
            <SmartWatchesSection />
            <ManufactureSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <FloatingConciergeLauncher />

      {/* Global Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <SupportConciergeModal />
      {is3DModalOpen && <Watch3DViewer />}
      {isLogoModalOpen && <LogoModal />}
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <CartProvider>
          <MainAppContent />
        </CartProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}
