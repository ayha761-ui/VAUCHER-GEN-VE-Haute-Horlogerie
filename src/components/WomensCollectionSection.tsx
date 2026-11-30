import React, { useState } from 'react';
import { WATCHES_CATALOG } from '../data/watches';
import { Watch } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { playLuxuryChime } from '../utils/audio';
import { Gem, Maximize2, Eye, ShoppingBag, Check, Sparkles } from 'lucide-react';

export const WomensCollectionSection: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { addToCart, setSelectedWatch, open3DViewer } = useCart();
  const { t, localizeWatch } = useLanguage();

  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [activePerspective, setActivePerspective] = useState<Record<string, number>>({});

  const womensWatches = WATCHES_CATALOG.filter((w) => w.isWomen || w.gender === 'women');

  const handleAdd = (watch: Watch) => {
    addToCart(watch);
    playLuxuryChime();
    setJustAddedId(watch.id);
    setTimeout(() => setJustAddedId(null), 1300);
  };

  const handleThumbnailClick = (watchId: string, idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePerspective((prev) => ({ ...prev, [watchId]: idx }));
  };

  return (
    <section
      id="femenina"
      className="py-14 sm:py-18 bg-gradient-to-b from-[#0b0a10] via-[#0e0c16] to-[#08090c] border-b border-[#251f30]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.24em] text-[#e8c599] uppercase mb-1.5">
              <Gem className="w-3.5 h-3.5" />
              <span>{t.womenSection.eyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
              {t.womenSection.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#b2a8be] max-w-md font-light leading-relaxed">
            {t.womenSection.subtitle}
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {womensWatches.map((rawWatch) => {
            const watch = localizeWatch(rawWatch);
            const gallery = watch.gallery && watch.gallery.length > 0 ? watch.gallery : [watch.image];
            const currentImgIndex = activePerspective[watch.id] || 0;
            const displayImg = gallery[currentImgIndex] || watch.image;

            return (
              <article
                key={watch.id}
                className="bg-[#0e0f17] border border-[#2b2236] hover:border-[#e8c599]/60 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl flex flex-col justify-between group"
              >
                {/* Image Showcase Frame */}
                <div className="relative aspect-[16/10] bg-[#07070d] overflow-hidden">
                  <WatchImage
                    src={displayImg}
                    alt={`${watch.name} - ${t.womenSection.perspectiveTitles[currentImgIndex] || ''}`}
                    reference={watch.reference}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f17] via-transparent to-transparent opacity-75 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 bg-[#0e0f17]/90 border border-[#e8c599]/50 rounded-md text-xs font-mono font-bold text-[#e8c599] uppercase tracking-wider">
                      {watch.badge || t.womenSection.defaultBadge}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 z-10">
                    <button
                      type="button"
                      onClick={() => open3DViewer(rawWatch)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0e0f17]/90 hover:bg-[#1f192b] text-[#e8c599] hover:text-white border border-[#e8c599]/60 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer shadow-lg"
                      title={t.catalog.view3DTitle}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>3D 360°</span>
                    </button>
                  </div>

                  {/* Same-watch perspective switcher with thumbnails */}
                  {gallery.length > 1 && (
                    <div className="absolute bottom-3 left-3.5 z-10 flex items-center gap-1.5 bg-[#0e0f17]/90 p-1 rounded-lg border border-[#33263e]">
                      {gallery.map((img, idx) => {
                        const label = t.womenSection.perspectiveLabels[idx] || `V${idx + 1}`;
                        const title = t.womenSection.perspectiveTitles[idx] || label;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => handleThumbnailClick(watch.id, idx, e)}
                            className={`flex items-center gap-1.5 pr-2 pl-1 py-0.5 rounded border transition-all cursor-pointer ${
                              currentImgIndex === idx
                                ? 'border-[#e8c599] bg-[#e8c599]/15 text-[#e8c599]'
                                : 'border-transparent text-[#9f96aa] hover:text-white'
                            }`}
                            title={title}
                          >
                            <div className="w-6 h-6 rounded overflow-hidden shrink-0">
                              <WatchImage
                                src={img}
                                alt={`${watch.name} · ${label}`}
                                reference={watch.reference}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-[10px] font-serif whitespace-nowrap">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Information Card Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#9f96aa] mb-1">
                      <span className="text-[#e8c599] font-serif uppercase tracking-wider">
                        {watch.collection}
                      </span>
                      <span>{watch.reference}</span>
                    </div>

                    <h3
                      onClick={() => setSelectedWatch(rawWatch)}
                      className="font-serif text-xl sm:text-2xl text-white font-medium group-hover:text-[#e8c599] transition-colors cursor-pointer"
                    >
                      {watch.name}
                    </h3>

                    <p className="text-xs text-[#9c94a8] mt-1.5 font-light leading-relaxed line-clamp-2">
                      {watch.description}
                    </p>
                  </div>

                  {/* Jewelry & Calibre Specs */}
                  <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#12101c] border border-[#271f33] rounded-xl text-xs">
                    <div>
                      <span className="text-[10px] text-[#7c7388] block">
                        {t.womenSection.diamondsAndCase}
                      </span>
                      <span className="text-white font-medium line-clamp-1">
                        {watch.case.material}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#7c7388] block">
                        {t.womenSection.complicationLabel}
                      </span>
                      <span className="text-[#e8c599] font-medium line-clamp-1">
                        <Sparkles className="w-3 h-3 inline mr-1" />
                        {watch.movement.calibre}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Price & Actions */}
                  <div className="pt-3 border-t border-[#251f30] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7f768c] block">
                        {t.womenSection.ddpFullLabel}
                      </span>
                      <span className="font-mono text-2xl font-bold text-white tabular-nums">
                        {formatPrice(watch.priceUSD)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedWatch(rawWatch)}
                        className="px-4 py-2.5 bg-[#171422] hover:bg-[#221c33] text-[#dfd7eb] text-xs font-medium rounded-lg border border-[#332a46] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 inline mr-1 text-[#e8c599]" />
                        {t.womenSection.detailsBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(rawWatch)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#caa165] via-[#e8c599] to-[#caa165] hover:from-[#d7ad71] hover:to-[#f0d1aa] text-black font-semibold text-xs rounded-lg shadow-lg transition-transform active:scale-95 cursor-pointer"
                      >
                        {justAddedId === watch.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{t.womenSection.added}</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-black" />
                            <span>{t.womenSection.addToBag}</span>
                          </>
                        )}
                      </button>
                    </div>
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
