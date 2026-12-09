import React, { useState } from 'react';
import { Logo } from './Logo';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { CurrencyCode, LanguageCode } from '../types';
import {
  ShoppingBag,
  ChevronDown,
  Globe,
  Menu,
  X,
  Maximize2,
  Headphones,
  Mail,
  Languages,
  Check,
} from 'lucide-react';

interface NavbarProps {
  currentRoute?: 'home' | 'tracking';
  onNavigate?: (route: 'home' | 'tracking', hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute = 'home', onNavigate }) => {
  const { currentCurrency, currencyInfo, setCurrency, allCurrencies } = useCurrency();
  const { totalItems, setIsCartOpen, setIsSupportOpen, open3DViewer } = useCart();
  const { language, languageInfo, allLanguages, setLanguage, t } = useLanguage();

  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (onNavigate && currentRoute !== 'home') {
      e.preventDefault();
      onNavigate('home', hash);
      setMobileMenuOpen(false);
    }
  };

  const handleTrackingLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('tracking');
      setMobileMenuOpen(false);
    }
  };

  const handleContactClick = () => {
    setCurrencyDropdownOpen(false);
    setLangDropdownOpen(false);
    setMobileMenuOpen(false);
    const contactEl = document.getElementById('contacte');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full bg-[#0b0a09]/96 backdrop-blur-md border-b border-[#2a241e] shadow-[0_6px_24px_rgba(0,0,0,0.5)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
        {/* Left: Brand Logo (Clickable to open full Logo Modal) */}
        <div className="shrink-0 flex items-center">
          <Logo size="md" showText={true} />
        </div>

        {/* Center: High-Legibility Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-5 text-[11.5px] tracking-[0.12em] uppercase font-sans text-[#e4dccf] font-medium">
          <a
            href="/#colleccio"
            onClick={(e) => handleSectionLink(e, '#colleccio')}
            className="hover:text-[#caa165] transition-colors whitespace-nowrap"
          >
            {t.nav.collection}
          </a>
          <a
            href="/#femenina"
            onClick={(e) => handleSectionLink(e, '#femenina')}
            className="text-[#e8c599] hover:text-[#fbf7ef] transition-colors whitespace-nowrap font-medium"
          >
            {t.nav.women}
          </a>
          <a
            href="/#connectats"
            onClick={(e) => handleSectionLink(e, '#connectats')}
            className="text-[#caa165] hover:text-[#f2dbb1] transition-colors whitespace-nowrap font-medium"
          >
            {t.nav.smart}
          </a>
          <a
            href="/#manufactura"
            onClick={(e) => handleSectionLink(e, '#manufactura')}
            className="hover:text-[#caa165] transition-colors whitespace-nowrap"
          >
            {t.nav.manufacture}
          </a>
          <a
            href="/tracking"
            onClick={handleTrackingLink}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === 'tracking' ? 'text-[#caa165] underline underline-offset-4' : 'hover:text-[#caa165]'
            }`}
          >
            {t.nav.tracking}
          </a>
          <button
            type="button"
            onClick={handleContactClick}
            title={t.nav.contactTitle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] hover:border-[#caa165]/70 rounded-lg text-[#edd29b] hover:text-[#fbf7ef] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-[#caa165]" />
            <span>{t.nav.contact}</span>
          </button>
        </nav>

        {/* Right: High-Contrast Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Compact Language Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangDropdownOpen(!langDropdownOpen);
                setCurrencyDropdownOpen(false);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-2.5 py-2 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] hover:border-[#caa165]/60 rounded-lg text-xs font-medium text-[#fbf7ef] transition-colors cursor-pointer shadow-sm"
              title={t.nav.languageTitle}
              aria-label={t.nav.languageTitle}
            >
              <Languages className="w-3.5 h-3.5 text-[#caa165]" />
              <span className="font-mono font-bold text-xs">{languageInfo.shortCode}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#a69c8d] transition-transform ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-48 bg-[#15120f] border border-[#322b23] rounded-xl shadow-2xl p-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-[#9c9182] border-b border-[#27221c] mb-1 font-semibold flex items-center justify-between">
                    <span>{t.nav.languageHeader}</span>
                    <Languages className="w-3.5 h-3.5 text-[#caa165]" />
                  </div>
                  <div className="divide-y divide-[#211d18]">
                    {allLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setLanguage(lang.code as LanguageCode);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded text-left transition-colors cursor-pointer ${
                          lang.code === language
                            ? 'bg-[#caa165]/20 text-[#caa165] font-semibold'
                            : 'text-[#d9d0c3] hover:bg-[#221d18]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#caa165] font-bold">
                            {lang.shortCode}
                          </span>
                          <span className="text-xs">{lang.nativeName}</span>
                        </div>
                        {lang.code === language && <Check className="w-3.5 h-3.5 text-[#caa165]" />}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Compact Currency Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCurrencyDropdownOpen(!currencyDropdownOpen);
                setLangDropdownOpen(false);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] hover:border-[#caa165]/60 rounded-lg text-xs font-medium text-[#fbf7ef] transition-colors cursor-pointer shadow-sm"
              title={t.nav.currencyTitle}
            >
              <span className="text-sm">{currencyInfo.flag}</span>
              <span className="font-mono font-bold text-xs">{currencyInfo.code}</span>
              <span className="text-[#a69c8d] text-xs hidden xl:inline font-mono">
                ({currencyInfo.symbol})
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#a69c8d] transition-transform ${
                  currencyDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {currencyDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCurrencyDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-[#15120f] border border-[#322b23] rounded-xl shadow-2xl p-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-[#9c9182] border-b border-[#27221c] mb-1 font-semibold flex items-center justify-between">
                    <span>{t.nav.currencyHeader}</span>
                    <Globe className="w-3.5 h-3.5 text-[#caa165]" />
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-[#211d18]">
                    {allCurrencies.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCurrency(c.code as CurrencyCode);
                          setCurrencyDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded text-left transition-colors cursor-pointer ${
                          c.code === currentCurrency
                            ? 'bg-[#caa165]/20 text-[#caa165] font-semibold'
                            : 'text-[#d9d0c3] hover:bg-[#221d18]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{c.flag}</span>
                          <span className="text-xs">
                            {c.code} · {t.currencyNames[c.code] || c.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs opacity-90 font-bold">{c.symbol}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-1.5 pt-1.5 border-t border-[#27221c] px-2 text-[9.5px] text-[#918677] text-center font-mono">
                    {t.nav.currencyFooter}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Luxury Bag Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-gradient-to-r from-[#c4964f] via-[#edd295] to-[#caa165] hover:from-[#d4a55a] hover:to-[#f5ddb0] text-[#0b0a09] font-semibold text-xs sm:text-sm rounded-lg shadow-[0_2px_12px_rgba(202,161,101,0.28)] transition-all cursor-pointer"
            title={t.nav.valiseTitle}
          >
            <ShoppingBag className="w-4 h-4 text-[#0b0a09]" />
            <span className="font-sans tracking-wide hidden sm:inline">{t.nav.valise}</span>
            {totalItems > 0 && (
              <span className="ml-0.5 px-2 py-0.5 bg-[#0b0a09] text-[#e5c384] text-[10px] font-bold rounded-full font-mono tabular-nums">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setCurrencyDropdownOpen(false);
              setLangDropdownOpen(false);
            }}
            className="lg:hidden p-1.5 text-[#a69c8d] hover:text-[#fbf7ef] bg-[#181512] border border-[#342c24] rounded-md transition-colors cursor-pointer"
            aria-label={t.nav.menuLabel}
          >
            {mobileMenuOpen ? <X className="w-4 h-4 text-[#caa165]" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#2a241e] bg-[#110f0d] px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 text-xs font-sans uppercase tracking-wider text-[#dfd6c8]">
            <a
              href="/#colleccio"
              onClick={(e) => {
                handleSectionLink(e, '#colleccio');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#181512] hover:bg-[#241f1a] rounded-lg border border-[#2d261f] text-center"
            >
              {t.nav.collection}
            </a>
            <a
              href="/#femenina"
              onClick={(e) => {
                handleSectionLink(e, '#femenina');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#181512] hover:bg-[#241f1a] rounded-lg border border-[#2d261f] text-center text-[#e8c599]"
            >
              {t.nav.womenMobile}
            </a>
            <a
              href="/#connectats"
              onClick={(e) => {
                handleSectionLink(e, '#connectats');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#181512] hover:bg-[#241f1a] rounded-lg border border-[#2d261f] text-center text-[#caa165]"
            >
              {t.nav.smartMobile}
            </a>
            <a
              href="/#manufactura"
              onClick={(e) => {
                handleSectionLink(e, '#manufactura');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#181512] hover:bg-[#241f1a] rounded-lg border border-[#2d261f] text-center"
            >
              {t.nav.manufacture}
            </a>
            <a
              href="/tracking"
              onClick={handleTrackingLink}
              className={`col-span-2 p-2.5 rounded-lg border text-center ${
                currentRoute === 'tracking'
                  ? 'bg-[#caa165]/15 border-[#caa165]/50 text-[#caa165]'
                  : 'bg-[#181512] hover:bg-[#241f1a] border-[#2d261f] text-[#caa165]'
              }`}
            >
              {t.nav.tracking}
            </a>
          </div>

          <div className="pt-2 border-t border-[#25201a] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleContactClick}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] rounded-lg text-xs font-sans font-medium text-[#caa165] cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{t.nav.contact}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                open3DViewer();
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] rounded-lg text-xs font-sans font-medium text-[#caa165]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{t.nav.studio3D}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSupportOpen(true);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] rounded-lg text-xs font-sans font-medium text-[#caa165]"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>{t.nav.concierge}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
