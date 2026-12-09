import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { playLuxuryChime } from '../utils/audio';
import {
  X,
  ShoppingBag,
  Check,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Images,
  ShieldCheck,
  Headphones,
  Award,
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedWatch: rawSelectedWatch,
    setSelectedWatch,
    addToCart,
    openConciergeWithWatch,
    open3DViewer,
  } = useCart();
  const { formatPrice } = useCurrency();
  const { t, localizeWatch } = useLanguage();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [engraving, setEngraving] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIndex(0);
    setEngraving('');
  }, [rawSelectedWatch?.id]);

  if (!rawSelectedWatch) return null;

  const selectedWatch = localizeWatch(rawSelectedWatch);

  const galleryImages =
    selectedWatch.gallery && selectedWatch.gallery.length > 0
      ? selectedWatch.gallery
      : [selectedWatch.image];

  const galleryLabels = t.productModal.galleryLabels;

  const currentDisplayImage = galleryImages[selectedImageIndex] || selectedWatch.image;

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleAddToCart = () => {
    addToCart(rawSelectedWatch, engraving);
    playLuxuryChime();
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setSelectedWatch(null);
    }, 1100);
  };

  const handleAskConcierge = () => {
    const formatted = formatPrice(selectedWatch.priceUSD);
    setSelectedWatch(null);
    openConciergeWithWatch(rawSelectedWatch, formatted);
  };

  const handleOpen3D = () => {
    const watchToShow = rawSelectedWatch;
    setSelectedWatch(null);
    open3DViewer(watchToShow);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      onClick={() => setSelectedWatch(null)}
    >
      <div
        className="relative w-full max-w-5xl bg-[#141210] border border-[#2f2821] rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setSelectedWatch(null)}
          className="absolute top-4 right-4 z-20 p-2 text-[#a3998b] hover:text-[#fbf7ef] bg-[#1c1814]/90 hover:bg-[#27211b] rounded-full border border-[#342c24] transition-colors cursor-pointer"
          title={t.productModal.closeTitle}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Same-Watch Multi-Angle Gallery */}
          <div className="md:col-span-5 bg-[#0e0c0a] border-b md:border-b-0 md:border-r border-[#27211b] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="relative rounded-xl overflow-hidden border border-[#2d261f] shadow-inner mb-3 group bg-[#090807]">
                <WatchImage
                  src={currentDisplayImage}
                  alt={`${selectedWatch.name} - ${galleryLabels[selectedImageIndex] || ''}`}
                  reference={selectedWatch.reference}
                  className="w-full aspect-square object-cover transition-all duration-500"
                />

                <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#141210]/90 border border-[#342c24] rounded text-[10px] font-mono text-[#caa165] tracking-widest uppercase z-10">
                  {selectedWatch.isWomen
                    ? t.productModal.womenBadge
                    : selectedWatch.badge || 'Haute Horlogerie'}
                </div>

                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/65 hover:bg-black/90 text-[#fbf7ef]/85 hover:text-[#fbf7ef] border border-[#3a3128] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                      aria-label={t.productModal.prevImage}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/65 hover:bg-black/90 text-[#fbf7ef]/85 hover:text-[#fbf7ef] border border-[#3a3128] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                      aria-label={t.productModal.nextImage}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={handleOpen3D}
                  className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-[#141210]/90 hover:bg-[#221d18] text-[#e5c384] hover:text-[#fbf7ef] border border-[#342c24] rounded-lg text-xs font-medium transition-all shadow-xl cursor-pointer z-10"
                  title={t.productModal.open3DTitle}
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>3D 360°</span>
                </button>
              </div>

              {galleryImages.length > 1 && (
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          selectedImageIndex === idx
                            ? 'border-[#caa165] ring-2 ring-[#caa165]/40 shadow-lg'
                            : 'border-[#2d261f] opacity-65 hover:opacity-100'
                        }`}
                        title={galleryLabels[idx] || `Vista ${idx + 1}`}
                      >
                        <WatchImage
                          src={img}
                          alt={`${selectedWatch.name} ${idx + 1}`}
                          reference={selectedWatch.reference}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#9b9182] font-mono px-1">
                    <span className="flex items-center gap-1 text-[#caa165]">
                      <Images className="w-3 h-3" />
                      <span>
                        {selectedImageIndex + 1} / {galleryImages.length}
                      </span>
                    </span>
                    <span className="truncate pl-2 text-right">
                      {galleryLabels[selectedImageIndex] || galleryLabels[0]}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-[#181512] border border-[#2c251f] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#caa165] font-medium">
                <Award className="w-4 h-4 shrink-0" />
                <span>{selectedWatch.certification}</span>
              </div>
              {selectedWatch.editionLimit && (
                <p className="text-[11px] text-[#a3998b]">{selectedWatch.editionLimit}</p>
              )}
            </div>
          </div>

          {/* Right Column: Specifications & Purchase Controls */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#9b9182] mb-1">
                <span>{selectedWatch.collection}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#caa165]">{selectedWatch.reference}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#fbf7ef] font-medium leading-tight">
                {selectedWatch.name}
              </h2>

              <p className="text-xs sm:text-sm text-[#cec5b7] mt-3 leading-relaxed font-normal">
                {selectedWatch.description}
              </p>
            </div>

            {/* Technical Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#1a1613] border border-[#2c251f]">
                <span className="text-[10px] uppercase tracking-wider text-[#8e8476] block mb-1">
                  {t.productModal.movementLabel}
                </span>
                <div className="text-[#fbf7ef] font-medium">{selectedWatch.movement.calibre}</div>
                <div className="text-[11px] text-[#b2a898] mt-0.5">
                  {selectedWatch.movement.type} · {selectedWatch.movement.powerReserveHours}h{' '}
                  {t.productModal.reserveUnit} · {selectedWatch.movement.jewels}{' '}
                  {t.productModal.jewelsUnit}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1a1613] border border-[#2c251f]">
                <span className="text-[10px] uppercase tracking-wider text-[#8e8476] block mb-1">
                  {t.productModal.caseLabel}
                </span>
                <div className="text-[#fbf7ef] font-medium">{selectedWatch.case.material}</div>
                <div className="text-[11px] text-[#b2a898] mt-0.5">
                  Ø {selectedWatch.case.diameterMm} mm · {selectedWatch.case.thicknessMm} mm ·{' '}
                  {selectedWatch.case.waterResistanceBar} bar
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1a1613] border border-[#2c251f]">
                <span className="text-[10px] uppercase tracking-wider text-[#8e8476] block mb-1">
                  {t.productModal.dialLabel}
                </span>
                <div className="text-[#fbf7ef]">{selectedWatch.dial.color}</div>
                <div className="text-[11px] text-[#b2a898] mt-0.5">{selectedWatch.dial.hands}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1a1613] border border-[#2c251f]">
                <span className="text-[10px] uppercase tracking-wider text-[#8e8476] block mb-1">
                  {t.productModal.strapLabel}
                </span>
                <div className="text-[#fbf7ef]">{selectedWatch.strap.material}</div>
                <div className="text-[11px] text-[#b2a898] mt-0.5">{selectedWatch.strap.clasp}</div>
              </div>
            </div>

            {/* Optional Custom Caseback Engraving */}
            <div className="p-4 rounded-xl bg-[#1a1613] border border-[#2e2720] space-y-2">
              <label
                htmlFor="engraving-input"
                className="text-xs font-medium text-[#e4dccf] flex items-center justify-between"
              >
                <span>{t.productModal.engravingLabel}</span>
                <span className="text-[10px] font-mono text-[#9b9182]">
                  {t.productModal.engravingMax}
                </span>
              </label>
              <input
                id="engraving-input"
                type="text"
                maxLength={16}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder={t.productModal.engravingPlaceholder}
                className="w-full px-3.5 py-2 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-xs text-[#fbf7ef] placeholder-[#756b5e] outline-none font-mono"
              />
            </div>

            {/* Interactive 3D & Concierge Triggers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleOpen3D}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1c1814] hover:bg-[#27211b] text-[#e5c384] hover:text-[#fbf7ef] border border-[#342c24] rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#caa165]" />
                <span>{t.productModal.explore3DBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleAskConcierge}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1c1814] hover:bg-[#27211b] text-[#e4dccf] hover:text-[#fbf7ef] border border-[#342c24] rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                <Headphones className="w-4 h-4 text-[#caa165]" />
                <span>{t.productModal.askConciergeBtn}</span>
              </button>
            </div>

            {/* Price & Primary Add to Bag */}
            <div className="pt-4 border-t border-[#27211b] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#918677] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{t.productModal.ddpFull}</span>
                </span>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#fbf7ef] tabular-nums">
                  {formatPrice(selectedWatch.priceUSD)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] text-[#0b0a09] font-semibold text-xs sm:text-sm rounded-xl shadow-xl transition-transform active:scale-95 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t.productModal.addedBtn}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#0b0a09]" />
                    <span>{t.productModal.addToValiseBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
