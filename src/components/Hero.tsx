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
    <section className="relative bg-gradient-to-b from-[#08090c] via-[#0b0d14] to-[#08090c] border-b border-[#1c2130] overflow-hidden">
      {/* Subtle radial glow behind showcase */}
      <div
        className="absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full bg-[#caa165]/[0.045] blur-3xl pointer-events-none"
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
              className="font-serif text-white font-normal leading-[1.08] tracking-tight"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.titleBefore}
              <span className="text-[#e4be7a] italic">{t.hero.titleHighlight}</span>
              {t.hero.titleAfter}
            </h1>

            <p className="text-sm sm:text-base text-[#b8c0d0] leading-relaxed max-w-xl font-light">
              {t.hero.subtitleBefore}
              <strong className="text-white font-medium">{t.hero.subtitleStrong1}</strong>
              {t.hero.subtitleMiddle}
              <strong className="text-white font-medium">{t.hero.subtitleStrong2}</strong>.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#colleccio"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#b88635] via-[#caa165] to-[#ddb062] hover:from-[#c79440] hover:to-[#e6bc70] text-black font-semibold text-xs sm:text-sm tracking-wide rounded-lg shadow-[0_6px_24px_rgba(202,161,101,0.28)] transition-all active:scale-95"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => open3DViewer(heroWatch)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#121622] hover:bg-[#1a2030] text-[#caa165] hover:text-white border border-[#2b3448] hover:border-[#caa165]/60 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#caa165]" />
                <span>{t.hero.studio3DCta}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSupportOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs sm:text-sm text-[#c8d0e0] hover:text-[#caa165] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#caa165]" />
                <span>{t.hero.conciergeCta}</span>
              </button>
            </div>

            {/* Active Piece Quick Info Strip */}
            <div className="pt-4 border-t border-[#1c2130] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-[#8892a4] uppercase tracking-wider block">
                  {t.hero.featuredPrefix} · {heroWatch.reference}
                </span>
                <span className="font-serif text-lg text-white font-medium">{heroWatch.name}</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono text-[#8892a4] block">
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
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#caa165]/30 via-[#caa165]/10 to-[#caa165]/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />

              <div className="relative rounded-2xl overflow-hidden bg-[#0a0c12] border border-[#262d3f] shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/3] bg-gradient-to-b from-[#11141e] to-[#07090e] overflow-hidden">
                  <WatchImage
                    src={heroWatch.image}
                    alt={heroWatch.name}
                    reference={heroWatch.reference}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c12] via-transparent to-transparent opacity-80 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 bg-[#0a0c12]/90 backdrop-blur-md border border-[#caa165]/50 rounded-md text-xs font-mono font-semibold text-[#caa165] uppercase tracking-wider">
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
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0c12]/90 hover:bg-[#181d2a] text-[#caa165] hover:text-white border border-[#caa165]/60 rounded-lg text-xs font-mono font-semibold backdrop-blur-md transition-all shadow-xl cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#caa165]" />
                      <span>3D 360°</span>
                    </button>
                  </div>

                  {/* Bottom bar inside showcase image */}
                  <div className="absolute bottom-3 inset-x-3.5 z-10 flex items-center justify-between gap-2">
                    <div className="text-xs text-[#d6deed] truncate font-light">
                      <Sparkles className="w-3.5 h-3.5 text-[#caa165] inline mr-1.5" />
                      {heroWatch.complication}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedWatch(rawHeroWatch)}
                        className="px-2.5 py-1.5 bg-[#121622]/95 hover:bg-[#1e2538] text-white text-xs rounded-md border border-[#2d364d] transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3 text-[#caa165]" />
                        <span>{t.hero.specSheetBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => open3DViewer(rawHeroWatch)}
                        className="px-2.5 py-1.5 bg-[#caa165] hover:bg-[#dcb474] text-black font-semibold text-xs rounded-md transition-colors cursor-pointer"
                      >
                        {t.hero.view3DBtn}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Model Selector Bar */}
                <div className="p-2.5 bg-[#0c0f17] border-t border-[#1e2433] flex items-center gap-2">
                  {heroShowcaseWatches.map((w, idx) => {
                    const isSelected = idx === activeHeroIndex;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setActiveHeroIndex(idx)}
                        className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-serif tracking-wide transition-all cursor-pointer border whitespace-nowrap truncate ${
                          isSelected
                            ? 'bg-[#caa165] text-black font-semibold border-[#caa165] shadow-sm'
                            : 'bg-[#121622] text-[#9fa9bc] hover:text-white border-[#242b3c]'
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-[#1c2130]">
          {t.hero.kpis.map((kpi, i) => (
            <div
              key={kpi.value}
              className="p-3.5 rounded-xl bg-[#0c0f16] border border-[#1c2232] flex flex-col space-y-1"
            >
              <span
                className={`font-mono text-base sm:text-lg font-bold tabular-nums ${
                  i % 2 === 1 ? 'text-[#caa165]' : 'text-white'
                }`}
              >
                {kpi.value}
              </span>
              <span className="text-xs text-[#8c95a6] leading-snug">{kpi.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
