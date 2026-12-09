import React, { useState } from 'react';
import { WATCHES_CATALOG } from '../data/watches';
import { Watch } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { playLuxuryChime } from '../utils/audio';
import { Cpu, Activity, BatteryCharging, Lock, Maximize2, Eye, ShoppingBag, Check } from 'lucide-react';

export const SmartWatchesSection: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { addToCart, setSelectedWatch, open3DViewer } = useCart();
  const { t, localizeWatch } = useLanguage();

  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [smartPerspectives, setSmartPerspectives] = useState<
    Record<string, 'frontal' | 'wrist' | 'macro'>
  >({});

  const smartWatches = WATCHES_CATALOG.filter((w) => w.isSmart);

  const handleAdd = (watch: Watch) => {
    addToCart(watch);
    playLuxuryChime();
    setJustAddedId(watch.id);
    setTimeout(() => setJustAddedId(null), 1300);
  };

  const togglePerspective = (id: string, perspective: 'frontal' | 'wrist' | 'macro') => {
    setSmartPerspectives((prev) => ({ ...prev, [id]: perspective }));
  };

  return (
    <section id="connectats" className="py-14 sm:py-18 bg-[#0b0a09] border-b border-[#241f19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.24em] text-[#caa165] uppercase mb-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>{t.smartSection.eyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf7ef] font-medium tracking-tight">
              {t.smartSection.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#c7bdb0] max-w-md font-normal leading-relaxed">
            {t.smartSection.subtitle}
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {smartWatches.map((rawWatch) => {
            const watch = localizeWatch(rawWatch);
            const activeType = smartPerspectives[watch.id] || 'frontal';
            const macroImg = watch.gallery && watch.gallery[2] ? watch.gallery[2] : undefined;
            const currentImg =
              activeType === 'wrist' && watch.wristShotImage
                ? watch.wristShotImage
                : activeType === 'macro' && macroImg
                  ? macroImg
                  : watch.image;

            return (
              <article
                key={watch.id}
                className="bg-[#141210] border border-[#2a241e] rounded-xl overflow-hidden hover:border-[#caa165]/55 transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                {/* Image & Perspective Frame */}
                <div className="relative aspect-[16/10] bg-[#0a0908] overflow-hidden">
                  <WatchImage
                    src={currentImg}
                    alt={`${watch.name} - ${t.smartSection.perspectives[activeType]}`}
                    reference={watch.reference}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-70 pointer-events-none" />

                  <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                    <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-[#caa165] bg-[#141210]/90 px-2.5 py-0.5 rounded border border-[#342c24]">
                      {watch.badge || t.smartSection.defaultBadge}
                    </span>
                  </div>

                  {/* Top Right Controls: Perspective Switch + 3D Launcher */}
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-[#141210]/90 p-0.5 rounded-md border border-[#342c24]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePerspective(watch.id, 'frontal');
                        }}
                        className={`px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-colors cursor-pointer ${
                          activeType === 'frontal'
                            ? 'bg-[#caa165] text-[#0b0a09] font-semibold'
                            : 'text-[#b2a898] hover:text-[#fbf7ef]'
                        }`}
                        title={t.smartSection.perspectiveTitles.frontal}
                      >
                        {t.smartSection.perspectives.frontal}
                      </button>
                      {watch.wristShotImage && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePerspective(watch.id, 'wrist');
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-colors cursor-pointer ${
                            activeType === 'wrist'
                              ? 'bg-[#caa165] text-[#0b0a09] font-semibold'
                              : 'text-[#b2a898] hover:text-[#fbf7ef]'
                          }`}
                          title={t.smartSection.perspectiveTitles.wrist}
                        >
                          {t.smartSection.perspectives.wrist}
                        </button>
                      )}
                      {macroImg && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePerspective(watch.id, 'macro');
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-colors cursor-pointer ${
                            activeType === 'macro'
                              ? 'bg-[#caa165] text-[#0b0a09] font-semibold'
                              : 'text-[#b2a898] hover:text-[#fbf7ef]'
                          }`}
                          title={t.smartSection.perspectiveTitles.macro}
                        >
                          {t.smartSection.perspectives.macro}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => open3DViewer(rawWatch)}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-[#141210]/90 hover:bg-[#221d18] text-[#caa165] hover:text-[#fbf7ef] border border-[#342c24] rounded-md text-[11px] font-medium transition-all cursor-pointer shadow-lg"
                      title={t.catalog.view3DTitle}
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>3D 360°</span>
                    </button>
                  </div>

                  {/* Micro Smart Highlights */}
                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] text-[#ebe3d6] bg-[#141210]/92 p-1.5 rounded-lg border border-[#2e2720] z-10">
                    <div className="flex items-center gap-1">
                      <Activity className="w-3 h-3 text-[#caa165]" />
                      <span>{t.smartSection.ecgClinical}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BatteryCharging className="w-3 h-3 text-[#caa165]" />
                      <span>
                        {watch.smartFeatures?.batteryLifeDays}
                        {t.smartSection.batterySuffix}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-[#caa165]" />
                      <span>{t.smartSection.encryptedChip}</span>
                    </div>
                  </div>
                </div>

                {/* Information Body */}
                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#9b9182] mb-1">
                      <span>{watch.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#caa165]">{watch.reference}</span>
                    </div>

                    <h3
                      onClick={() => setSelectedWatch(rawWatch)}
                      className="font-serif text-xl text-[#fbf7ef] font-medium group-hover:text-[#caa165] transition-colors cursor-pointer"
                    >
                      {watch.name}
                    </h3>

                    <p className="text-xs text-[#b5ab9c] mt-1 font-normal leading-relaxed line-clamp-2">
                      {watch.description}
                    </p>
                  </div>

                  {watch.smartFeatures && (
                    <div className="space-y-2.5 p-3.5 bg-[#1a1613] rounded-xl border border-[#2e2720] text-xs">
                      <div className="text-[10px] uppercase tracking-wider text-[#caa165] font-mono font-semibold">
                        {t.smartSection.techHeader}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] text-[#c7bdb0]">
                        <div>
                          <span className="text-[#8e8476] block text-[10px]">
                            {t.smartSection.osLabel}
                          </span>
                          <span className="text-[#fbf7ef] font-mono">{watch.smartFeatures.os}</span>
                        </div>
                        <div>
                          <span className="text-[#8e8476] block text-[10px]">
                            {t.smartSection.connectivityLabel}
                          </span>
                          <span className="text-[#fbf7ef]">{watch.smartFeatures.connectivity}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Price & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#26201a]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8e8476] block">
                        {t.smartSection.ddpFullLabel}
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#fbf7ef] tabular-nums">
                        {formatPrice(watch.priceUSD)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedWatch(rawWatch)}
                        className="px-4 py-2.5 bg-[#1c1814] hover:bg-[#27211b] text-[#e5ddd0] text-xs font-medium rounded-lg border border-[#342c24] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 inline mr-1 text-[#caa165]" />
                        {t.smartSection.detailsBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(rawWatch)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] text-[#0b0a09] font-semibold text-xs rounded-lg shadow-lg transition-transform active:scale-95 cursor-pointer"
                      >
                        {justAddedId === watch.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{t.smartSection.added}</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#0b0a09]" />
                            <span>{t.smartSection.addToBag}</span>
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
