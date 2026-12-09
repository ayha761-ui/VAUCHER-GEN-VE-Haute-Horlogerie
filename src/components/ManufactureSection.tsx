import React from 'react';
import { Award, ShieldCheck, Globe2, Headphones, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const ManufactureSection: React.FC = () => {
  const { setIsSupportOpen, setIsLogoModalOpen } = useCart();
  const { t } = useLanguage();

  const cardIcons = [Award, Globe2, ShieldCheck, Sparkles];

  return (
    <section
      id="manufactura"
      className="py-14 sm:py-18 bg-gradient-to-b from-[#0b0a09] to-[#12100d] border-b border-[#241f19]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Manufacture Heritage Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono tracking-[0.25em] text-[#caa165] uppercase block">
              {t.manufacture.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf7ef] font-medium leading-tight">
              {t.manufacture.title}
            </h2>
            <p className="text-sm text-[#cec5b7] leading-relaxed font-normal">
              {t.manufacture.paragraphBefore}
              <strong className="text-[#fbf7ef] font-semibold">Vaucher &amp; Genève</strong>
              {t.manufacture.paragraphMiddle}
              <span className="text-[#e4be7a] font-medium">{t.manufacture.paragraphAfter}</span>.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsLogoModalOpen(true)}
                className="px-5 py-2.5 bg-[#181512] hover:bg-[#241f1a] border border-[#342c24] text-[#e5c384] hover:text-[#fbf7ef] rounded-lg text-xs font-medium transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 inline mr-1.5 text-[#caa165]" />
                {t.manufacture.exploreSealBtn}
              </button>
              <button
                type="button"
                onClick={() => setIsSupportOpen(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] text-[#0b0a09] font-semibold rounded-lg text-xs transition-transform active:scale-95 cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5 inline mr-1.5" />
                {t.manufacture.consultMasterBtn}
              </button>
            </div>
          </div>

          <div id="garantia" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.manufacture.cards.map((card, idx) => {
              const Icon = cardIcons[idx] || Award;
              return (
                <div
                  key={card.title}
                  className="p-5 rounded-xl bg-[#141210] border border-[#2a241e] space-y-2"
                >
                  <Icon className="w-5 h-5 text-[#caa165]" />
                  <h3 className="font-serif text-lg text-[#fbf7ef] font-medium">{card.title}</h3>
                  <p className="text-xs text-[#b0a697] leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
