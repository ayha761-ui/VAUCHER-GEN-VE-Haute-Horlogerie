import React, { useEffect, useState } from 'react';
import { X, Award, ShieldCheck, Compass, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { CrestSVG } from './Logo';

export const LogoModal: React.FC = () => {
  const { isLogoModalOpen, setIsLogoModalOpen, open3DViewer } = useCart();
  const { t, locale } = useLanguage();
  const [genevaTime, setGenevaTime] = useState('');

  useEffect(() => {
    if (!isLogoModalOpen) return;

    const updateGenevaClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(locale, {
          timeZone: 'Europe/Zurich',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setGenevaTime(formatted);
      } catch {
        setGenevaTime(new Date().toLocaleTimeString(locale, { hour12: false }));
      }
    };

    updateGenevaClock();
    const timer = window.setInterval(updateGenevaClock, 1000);
    return () => clearInterval(timer);
  }, [isLogoModalOpen, locale]);

  if (!isLogoModalOpen) return null;

  const icons = [Award, Compass, ShieldCheck];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200"
      onClick={() => setIsLogoModalOpen(false)}
    >
      <div
        className="relative w-full max-w-2xl bg-gradient-to-b from-[#161310] to-[#0b0a09] border border-[#302922] rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden p-7 sm:p-10 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          type="button"
          onClick={() => setIsLogoModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1c1814] hover:bg-[#27211b] text-[#a3998b] hover:text-[#fbf7ef] border border-[#322b23] transition-colors cursor-pointer"
          aria-label={t.logoModal.closeLabel}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Full Animated Caliber Crest Presentation */}
        <div className="flex flex-col items-center">
          <div className="relative p-6 rounded-full bg-radial from-[#221c15] via-[#110e0b] to-[#070605] border border-[#caa165]/40 shadow-[0_0_60px_rgba(202,161,101,0.18)] mb-5">
            <CrestSVG className="w-40 h-40 sm:w-48 sm:h-48" detailed />
          </div>

          {/* Live Geneva Mechanical Readout */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#181511] border border-[#2f2820] text-[11px] font-mono text-[#e5ddd0] mb-4 tabular-nums">
            <span className="flex items-center gap-1.5 text-[#caa165]">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {t.logoModal.genevaPrefix} {genevaTime || '--:--:--'} CET
              </span>
            </span>
            <span className="text-[#4a4136]" aria-hidden="true">
              |
            </span>
            <span>28.800 alt/h · 4 Hz</span>
            <span className="text-[#4a4136] hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline text-[#b5ab9c]">{t.logoModal.activeTourbillon}</span>
          </div>

          <span className="text-xs font-mono tracking-[0.32em] text-[#caa165] uppercase mb-1.5">
            {t.logoModal.heritageLine}
          </span>

          <h2
            className="text-2xl sm:text-3xl text-[#fbf7ef] tracking-[0.22em] font-semibold mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VAUCHER &amp; GENÈVE
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-[#e0d7c9] max-w-lg leading-relaxed mb-6">
            {t.logoModal.quote}
          </p>

          {/* 3 Heritage Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full text-left mb-7">
            {t.logoModal.pillars.map((pillar, idx) => {
              const Icon = icons[idx] || Award;
              return (
                <div key={pillar.title} className="p-3.5 rounded-xl bg-[#13110e] border border-[#28221c]">
                  <Icon className="w-4 h-4 text-[#caa165] mb-1.5" />
                  <div className="text-sm font-serif font-semibold text-[#fbf7ef]">{pillar.title}</div>
                  <div className="text-[11px] text-[#9e9486] mt-0.5 leading-snug">{pillar.desc}</div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <button
              type="button"
              onClick={() => {
                setIsLogoModalOpen(false);
                open3DViewer();
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-[#b88635] via-[#caa165] to-[#ddb062] hover:from-[#c79440] hover:to-[#e6bc70] text-[#0b0a09] font-semibold text-xs tracking-wider uppercase rounded-lg shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              {t.logoModal.view3DBtn}
            </button>
            <button
              type="button"
              onClick={() => setIsLogoModalOpen(false)}
              className="px-5 py-2.5 bg-[#1b1814] hover:bg-[#26211b] text-[#e5ddd0] text-xs font-medium rounded-lg border border-[#322b23] transition-colors cursor-pointer"
            >
              {t.logoModal.backBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
