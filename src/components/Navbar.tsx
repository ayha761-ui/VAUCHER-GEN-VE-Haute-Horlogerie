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
  Award,
  Languages,
  Check,
} from 'lucide-react';

interface NavbarProps {
  currentRoute?: 'home' | 'tracking';
  onNavigate?: (route: 'home' | 'tracking', hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute = 'home', onNavigate }) => {
  const { currentCurrency, currencyInfo, setCurrency, allCurrencies } = useCurrency();
  const { totalItems, setIsCartOpen, setIsSupportOpen, open3DViewer, setIsLogoModalOpen } = useCart();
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

  return (
    <header className="sticky top-0 z-40 w-full bg-[#08090c]/95 backdrop-blur-md border-b border-[#222735] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
        {/* Left: Brand Logo (Clickable to open full Logo Modal) */}
        <div className="shrink-0 flex items-center">
          <Logo size="md" showText={true} />
        </div>

        {/* Center: High-Legibility Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-5 text-[12px] tracking-[0.14em] uppercase font-serif text-[#d6deed] font-medium">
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
            className="text-[#e8c599] hover:text-white transition-colors whitespace-nowrap font-medium"
          >
            {t.nav.women}
          </a>
          <a
            href="/#connectats"
            onClick={(e) => handleSectionLink(e, '#connectats')}
            className="text-[#caa165] hover:text-[#f4dcb0] transition-colors whitespace-nowrap font-medium"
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
          <button
            type="button"
            onClick={() => setIsLogoModalOpen(true)}
            className="hover:text-[#caa165] transition-colors whitespace-nowrap cursor-pointer text-left"
          >
            {t.nav.officialSeal}
          </button>
          <a
            href="/tracking"
            onClick={handleTrackingLink}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === 'tracking' ? 'text-[#caa165] underline underline-offset-4' : 'hover:text-[#caa165]'
            }`}
          >
            {t.nav.tracking}
          </a>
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
              className="flex items-center gap-1.5 px-2.5 py-2 bg-[#121622] hover:bg-[#1a2030] border border-[#293246] hover:border-[#caa165]/60 rounded-lg text-xs font-medium text-white transition-colors cursor-pointer shadow-sm"
              title={t.nav.languageTitle}
              aria-label={t.nav.languageTitle}
            >
              <Languages className="w-3.5 h-3.5 text-[#caa165]" />
              <span className="font-mono font-bold text-xs">{languageInfo.shortCode}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#9aa4b6] transition-transform ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-48 bg-[#10121a] border border-[#2b3040] rounded-xl shadow-2xl p-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-[#8e95a5] border-b border-[#202432] mb-1 font-semibold flex items-center justify-between">
                    <span>{t.nav.languageHeader}</span>
                    <Languages className="w-3.5 h-3.5 text-[#caa165]" />
                  </div>
                  <div className="divide-y divide-[#181a24]">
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
                            : 'text-[#c2c8d6] hover:bg-[#181b26]'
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
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 bg-[#121622] hover:bg-[#1a2030] border border-[#293246] hover:border-[#caa165]/60 rounded-lg text-xs font-medium text-white transition-colors cursor-pointer shadow-sm"
              title={t.nav.currencyTitle}
            >
              <span className="text-sm">{currencyInfo.flag}</span>
              <span className="font-mono font-bold text-xs">{currencyInfo.code}</span>
              <span className="text-[#9aa4b6] text-xs hidden xl:inline font-mono">
                ({currencyInfo.symbol})
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#9aa4b6] transition-transform ${
                  currencyDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {currencyDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCurrencyDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-[#10121a] border border-[#2b3040] rounded-xl shadow-2xl p-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-[#8e95a5] border-b border-[#202432] mb-1 font-semibold flex items-center justify-between">
                    <span>{t.nav.currencyHeader}</span>
                    <Globe className="w-3.5 h-3.5 text-[#caa165]" />
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-[#181a24]">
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
                            : 'text-[#c2c8d6] hover:bg-[#181b26]'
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
                  <div className="mt-1.5 pt-1.5 border-t border-[#202432] px-2 text-[9.5px] text-[#858e9f] text-center font-mono">
                    {t.nav.currencyFooter}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Luxury Valise / Shopping Bag Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-gradient-to-r from-[#caa165] via-[#f0d494] to-[#caa165] hover:from-[#d8ab5b] hover:to-[#f7deb0] text-black font-semibold text-xs sm:text-sm rounded-lg shadow-[0_2px_12px_rgba(202,161,101,0.3)] transition-all cursor-pointer"
            title={t.nav.valiseTitle}
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="font-serif tracking-wider hidden sm:inline">{t.nav.valise}</span>
            {totalItems > 0 && (
              <span className="ml-0.5 px-2 py-0.5 bg-black text-[#caa165] text-[10px] font-bold rounded-full font-mono">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button (Never overflows!) */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setCurrencyDropdownOpen(false);
              setLangDropdownOpen(false);
            }}
            className="lg:hidden p-1.5 text-[#8e95a5] hover:text-white bg-[#12141c] border border-[#272b38] rounded-md transition-colors cursor-pointer"
            aria-label={t.nav.menuLabel}
          >
            {mobileMenuOpen ? <X className="w-4 h-4 text-[#caa165]" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation (When hamburger is opened) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#202534] bg-[#0b0e14] px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 text-xs font-serif uppercase tracking-wider text-[#c3cad8]">
            <a
              href="/#colleccio"
              onClick={(e) => {
                handleSectionLink(e, '#colleccio');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#121620] hover:bg-[#181d2a] rounded-lg border border-[#222938] text-center"
            >
              {t.nav.collection}
            </a>
            <a
              href="/#femenina"
              onClick={(e) => {
                handleSectionLink(e, '#femenina');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#121620] hover:bg-[#181d2a] rounded-lg border border-[#222938] text-center text-[#e8c599]"
            >
              {t.nav.womenMobile}
            </a>
            <a
              href="/#connectats"
              onClick={(e) => {
                handleSectionLink(e, '#connectats');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#121620] hover:bg-[#181d2a] rounded-lg border border-[#222938] text-center text-[#caa165]"
            >
              {t.nav.smartMobile}
            </a>
            <a
              href="/#manufactura"
              onClick={(e) => {
                handleSectionLink(e, '#manufactura');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 bg-[#121620] hover:bg-[#181d2a] rounded-lg border border-[#222938] text-center"
            >
              {t.nav.manufacture}
            </a>
            <a
              href="/tracking"
              onClick={handleTrackingLink}
              className={`col-span-2 p-2.5 rounded-lg border text-center ${
                currentRoute === 'tracking'
                  ? 'bg-[#caa165]/15 border-[#caa165]/50 text-[#caa165]'
                  : 'bg-[#121620] hover:bg-[#181d2a] border-[#222938] text-[#caa165]'
              }`}
            >
              {t.nav.tracking}
            </a>
          </div>

          <div className="pt-2 border-t border-[#1a1f2b] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsLogoModalOpen(true);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#121620] hover:bg-[#1b202e] border border-[#293246] rounded-lg text-xs font-serif text-[#caa165]"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{t.nav.officialSeal}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                open3DViewer();
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#121620] hover:bg-[#1b202e] border border-[#293246] rounded-lg text-xs font-serif text-[#caa165]"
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
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-[#121620] hover:bg-[#1b202e] border border-[#293246] rounded-lg text-xs font-serif text-[#caa165]"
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
