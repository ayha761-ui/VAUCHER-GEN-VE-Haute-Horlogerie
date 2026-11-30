import React, { useState } from 'react';
import { WATCHES_CATALOG } from '../data/watches';
import { Watch } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { playLuxuryChime } from '../utils/audio';
import { Eye, ShoppingBag, Check, Maximize2 } from 'lucide-react';

type FilterTab = 'all' | 'complications' | 'women' | 'smart' | 'sport';

export const ProductGrid: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { addToCart, setSelectedWatch, open3DViewer } = useCart();
  const { t, localizeWatch } = useLanguage();

  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [cardImageIndex, setCardImageIndex] = useState<Record<string, number>>({});

  const filteredWatches = WATCHES_CATALOG.filter((w) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'women') return Boolean(w.isWomen || w.gender === 'women');
    if (activeFilter === 'smart') return Boolean(w.isSmart);
    if (activeFilter === 'sport') return w.id.includes('abyssus') || w.id.includes('chrono');
    if (activeFilter === 'complications') return !w.isSmart && !w.isWomen && !w.id.includes('abyssus');
    return true;
  });

  const handleAdd = (watch: Watch, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(watch);
    playLuxuryChime();
    setJustAddedId(watch.id);
    setTimeout(() => setJustAddedId(null), 1300);
  };

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: t.catalog.filters.all },
    { id: 'complications', label: t.catalog.filters.complications },
    { id: 'women', label: t.catalog.filters.women },
    { id: 'smart', label: t.catalog.filters.smart },
    { id: 'sport', label: t.catalog.filters.sport },
  ];

  return (
    <section id="colleccio" className="py-14 sm:py-18 bg-[#08090c] border-b border-[#191d29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#caa165] block mb-1.5">
              {t.catalog.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
              {t.catalog.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0e1118] border border-[#202636] rounded-xl">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#caa165] text-black font-semibold shadow-sm'
                    : 'text-[#9aa4b6] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWatches.map((rawWatch) => {
            const watch = localizeWatch(rawWatch);
            const gallery = watch.gallery && watch.gallery.length > 0 ? watch.gallery : [watch.image];
            const activeIdx = cardImageIndex[watch.id] || 0;
            const currentImg = gallery[activeIdx] || watch.image;

            return (
              <article
                key={watch.id}
                className="group flex flex-col bg-[#0d0f15] border border-[#202432] rounded-xl overflow-hidden hover:border-[#caa165]/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#caa165]/5"
              >
                {/* Product Visual Frame with 4:3 Proportion */}
                <div
                  className="relative aspect-[4/3] bg-[#090b0f] overflow-hidden cursor-pointer"
                  onClick={() => setSelectedWatch(rawWatch)}
                >
                  <WatchImage
                    src={currentImg}
                    alt={watch.name}
                    reference={watch.reference}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f15] via-transparent to-transparent opacity-60 pointer-events-none" />

                  {(watch.badge || watch.isWomen) && (
                    <div className="absolute top-3 left-3 text-[10px] tracking-widest uppercase font-mono font-medium text-[#caa165] bg-[#0d0f15]/90 px-2.5 py-1 rounded border border-[#2a2f3f] z-10">
                      {watch.isWomen ? t.catalog.womenBadge : watch.badge}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      open3DViewer(rawWatch);
                    }}
                    className="absolute top-3 right-3 flex items-center gap-1 text-[10px] tracking-wider font-mono text-[#caa165] hover:text-white bg-[#0d0f15]/90 hover:bg-[#161a25] px-2.5 py-1 rounded border border-[#252937] transition-colors cursor-pointer z-10"
                    title={t.catalog.view3DTitle}
                  >
                    <Maximize2 className="w-3 h-3 text-[#caa165]" />
                    <span>{t.catalog.view3DBtn}</span>
                  </button>

                  {/* Explicit Same-Watch Perspective Switcher (Dial / On Wrist / Macro) */}
                  {gallery.length > 1 && (
                    <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1 bg-[#090b10]/90 px-1.5 py-0.5 rounded-md border border-[#232938]">
                      {gallery.map((_, gIdx) => {
                        const label = t.catalog.perspectiveLabels[gIdx] || `V${gIdx + 1}`;
                        const title = t.catalog.perspectiveTitles[gIdx] || label;
                        return (
                          <button
                            key={gIdx}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCardImageIndex((prev) => ({ ...prev, [watch.id]: gIdx }));
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-serif transition-all cursor-pointer ${
                              activeIdx === gIdx
                                ? 'bg-[#caa165] text-black font-semibold'
                                : 'text-[#8e98aa] hover:text-white'
                            }`}
                            title={title}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Quick Hover Actions */}
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-3 z-10 pointer-events-none group-hover:pointer-events-auto">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        open3DViewer(rawWatch);
                      }}
                      className="flex items-center gap-1 px-3 py-2 bg-[#12141c]/95 hover:bg-[#1a1d29] text-[#caa165] text-xs font-medium rounded shadow-lg border border-[#2f3547] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{t.catalog.view3DBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedWatch(rawWatch);
                      }}
                      className="flex items-center gap-1 px-3 py-2 bg-[#12141c]/95 hover:bg-[#1a1d29] text-white text-xs font-medium rounded shadow-lg border border-[#2f3547] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#caa165]" />
                      <span>{t.catalog.detailsBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Card Metadata Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#8892a4] mb-1">
                      <span>{watch.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#caa165] truncate">{watch.reference}</span>
                    </div>

                    <h3
                      onClick={() => setSelectedWatch(rawWatch)}
                      className="font-serif text-lg sm:text-xl text-white font-medium group-hover:text-[#caa165] transition-colors cursor-pointer leading-snug"
                    >
                      {watch.name}
                    </h3>

                    <p className="text-xs text-[#8f98a8] mt-1.5 line-clamp-2 font-light leading-relaxed">
                      {watch.complication}
                    </p>
                  </div>

                  {/* Card Footer: Price + Add to Bag */}
                  <div className="pt-3.5 border-t border-[#1b202d] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#6e7788] block">
                        {t.catalog.ddpLabel}
                      </span>
                      <span className="font-mono text-lg font-bold text-white tabular-nums">
                        {formatPrice(watch.priceUSD)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleAdd(rawWatch, e)}
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] text-black font-semibold text-xs rounded-lg shadow transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                    >
                      {justAddedId === watch.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.catalog.added}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{t.catalog.addToBag}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
