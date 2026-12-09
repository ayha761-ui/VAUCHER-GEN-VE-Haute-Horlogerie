import React, { useState } from 'react';
import { WATCHES_CATALOG } from '../data/watches';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { Maximize2, ArrowRight, Eye, ShieldCheck, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { setSelectedWatch, setIsSupportOpen, open3DViewer } = useCart();
  const { t, localizeWatch } = useLanguage();

  // Curated 3 showcase watches for the Hero interactive selector
  const heroShowcaseWatches = [
    WATCHES_CATALOG[0], // Astralis Tourbillon
    WATCHES_CATALOG[1], // Constellation Céleste Dame
    WATCHES_CATALOG[3], // Horizon Connecté Titan-V
  ].filter(Boolean);

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const rawHeroWatch = heroShowcaseWatches[activeHeroIndex] || WATCHES_CATALOG[0];
  const heroWatch = localizeWatch(rawHeroWatch);

  return (
    <section className="relative bg-gradient-to-b from-[#0b0a09] via-[#12100d] to-[#0b0a09] border-b border-[#27211b] overflow-hidden">
      {/* Subtle warm champagne glow behind showcase */}
      <div
        className="absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full bg-[#caa165]/[0.05] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & Primary CTAs */}
          <div className="lg:col-span-6 space-y-5 relative z-10">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.22em] text-[#caa165] uppercase">
              <span>{t.hero.eyebrowLeft}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.eyebrowRight}</span>
            </div>

            <h1
              className="font-serif text-[#fbf7ef] font-medium leading-[1.08] tracking-tight"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.titleBefore}
              <span className="text-[#e4be7a] italic font-normal">{t.hero.titleHighlight}</span>
              {t.hero.titleAfter}
            </h1>

            <p className="text-sm sm:text-base text-[#cfc6b8] leading-relaxed max-w-xl font-normal">
              {t.hero.subtitleBefore}
              <strong className="text-[#fbf7ef] font-semibold">{t.hero.subtitleStrong1}</strong>
              {t.hero.subtitleMiddle}
              <strong className="text-[#fbf7ef] font-semibold">{t.hero.subtitleStrong2}</strong>.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#colleccio"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#b88635] via-[#caa165] to-[#ddb062] hover:from-[#c79440] hover:to-[#e6bc70] text-[#0b0a09] font-semibold text-xs sm:text-sm tracking-wide rounded-lg shadow-[0_6px_24px_rgba(202,161,101,0.26)] transition-all active:scale-95"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => open3DViewer(heroWatch)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#181512] hover:bg-[#241f1a] text-[#e5c384] hover:text-[#fbf7ef] border border-[#342c24] hover:border-[#caa165]/60 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#caa165]" />
                <span>{t.hero.studio3DCta}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSupportOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs sm:text-sm text-[#d9d0c3] hover:text-[#caa165] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#caa165]" />
                <span>{t.hero.conciergeCta}</span>
              </button>
            </div>

            {/* Active Piece Quick Info Strip */}
            <div className="pt-4 border-t border-[#27211b] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-[#9b9182] uppercase tracking-wider block">
                  {t.hero.featuredPrefix} · {heroWatch.reference}
                </span>
                <span className="font-serif text-xl text-[#fbf7ef] font-medium">{heroWatch.name}</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono text-[#9b9182] block">
                  {t.hero.ddpIncluded}
                </span>
                <span className="font-mono text-xl font-bold text-[#e4be7a] tabular-nums">
                  {formatPrice(heroWatch.priceUSD)}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase + Interactive Model Selector */}
          <div className="lg:col-span-6 relative z-10 flex flex-col items-center">
            <div className="relative group w-full max-w-lg mx-auto">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#caa165]/25 via-[#caa165]/8 to-[#caa165]/25 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />

              <div className="relative rounded-2xl overflow-hidden bg-[#141210] border border-[#2e2821] shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/3] bg-gradient-to-b from-[#171410] to-[#090807] overflow-hidden">
                  <WatchImage
                    src={heroWatch.image}
                    alt={heroWatch.name}
                    reference={heroWatch.reference}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-80 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 bg-[#141210]/90 backdrop-blur-md border border-[#caa165]/50 rounded-md text-xs font-mono font-semibold text-[#caa165] uppercase tracking-wider">
                      {heroWatch.isSmart
                        ? t.hero.badgeSmart
                        : heroWatch.isWomen
                          ? t.hero.badgeWomen
                          : heroWatch.badge || t.hero.badgeDefault}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 z-10">
                    <button
                      type="button"
                      onClick={() => open3DViewer(heroWatch)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#141210]/90 hover:bg-[#221d18] text-[#e5c384] hover:text-[#fbf7ef] border border-[#caa165]/55 rounded-lg text-xs font-mono font-semibold backdrop-blur-md transition-all shadow-xl cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#caa165]" />
                      <span>3D 360°</span>
                    </button>
                  </div>

                  {/* Bottom bar inside showcase image */}
                  <div className="absolute bottom-3 inset-x-3.5 z-10 flex items-center justify-between gap-2">
                    <div className="text-xs text-[#e4dccf] truncate font-normal">
                      <Sparkles className="w-3.5 h-3.5 text-[#caa165] inline mr-1.5" />
                      {heroWatch.complication}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedWatch(rawHeroWatch)}
                        className="px-2.5 py-1.5 bg-[#181512]/95 hover:bg-[#27211b] text-[#fbf7ef] text-xs rounded-md border border-[#3a3128] transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3 text-[#caa165]" />
                        <span>{t.hero.specSheetBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => open3DViewer(rawHeroWatch)}
                        className="px-2.5 py-1.5 bg-[#caa165] hover:bg-[#dcb474] text-[#0b0a09] font-semibold text-xs rounded-md transition-colors cursor-pointer"
                      >
                        {t.hero.view3DBtn}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Model Selector Bar */}
                <div className="p-2.5 bg-[#12100e] border-t border-[#27211b] flex items-center gap-2">
                  {heroShowcaseWatches.map((w, idx) => {
                    const isSelected = idx === activeHeroIndex;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setActiveHeroIndex(idx)}
                        className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-sans font-medium tracking-wide transition-all cursor-pointer border whitespace-nowrap truncate ${
                          isSelected
                            ? 'bg-[#caa165] text-[#0b0a09] font-semibold border-[#caa165] shadow-sm'
                            : 'bg-[#1a1714] text-[#b3a999] hover:text-[#fbf7ef] border-[#2e2821]'
                        }`}
                      >
                        {t.hero.selectorLabels[idx]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI Trust Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-[#27211b]">
          {t.hero.kpis.map((kpi, i) => (
            <div
              key={kpi.value}
              className="p-3.5 rounded-xl bg-[#141210] border border-[#2a241e] flex flex-col space-y-1"
            >
              <span
                className={`font-mono text-base sm:text-lg font-bold tabular-nums ${
                  i % 2 === 1 ? 'text-[#caa165]' : 'text-[#fbf7ef]'
                }`}
              >
                {kpi.value}
              </span>
              <span className="text-xs text-[#a3998b] leading-snug">{kpi.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
