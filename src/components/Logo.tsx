import React, { useEffect, useId, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  clickable?: boolean;
}

interface CrestSVGProps {
  className?: string;
  detailed?: boolean;
}

export const CrestSVG: React.FC<CrestSVGProps> = ({
  className = 'w-9 h-9',
  detailed = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const hourRef = useRef<SVGGElement | null>(null);
  const minuteRef = useRef<SVGGElement | null>(null);
  const secondRef = useRef<SVGGElement | null>(null);
  const tourbillonRef = useRef<SVGGElement | null>(null);
  const balanceRef = useRef<SVGGElement | null>(null);
  const gearRef = useRef<SVGGElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateAngles = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const sec = now.getSeconds() + ms / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      const secDeg = sec * 6;
      const minDeg = min * 6;
      const hrDeg = hr * 30;

      if (hourRef.current) {
        hourRef.current.setAttribute('transform', `rotate(${hrDeg.toFixed(2)} 60 60)`);
      }
      if (minuteRef.current) {
        minuteRef.current.setAttribute('transform', `rotate(${minDeg.toFixed(2)} 60 60)`);
      }
      if (secondRef.current) {
        secondRef.current.setAttribute('transform', `rotate(${secDeg.toFixed(2)} 60 60)`);
      }

      if (!reducedMotion) {
        const t = now.getTime() / 1000;
        // Tourbillon carriage completes 1 revolution per 60 seconds
        const cageDeg = (sec * 6) % 360;
        // 4 Hz mechanical balance wheel oscillation
        const balanceDeg = Math.sin(t * Math.PI * 5) * 18;
        // Main escapement wheel continuous gentle rotation
        const gearDeg = (t * 24) % 360;

        if (tourbillonRef.current) {
          tourbillonRef.current.setAttribute('transform', `rotate(${cageDeg.toFixed(2)} 60 79)`);
        }
        if (balanceRef.current) {
          balanceRef.current.setAttribute('transform', `rotate(${balanceDeg.toFixed(2)} 60 79)`);
        }
        if (gearRef.current) {
          gearRef.current.setAttribute('transform', `rotate(${(-gearDeg).toFixed(2)} 60 60)`);
        }
        rafId = requestAnimationFrame(updateAngles);
      }
    };

    updateAngles();

    // Even under reduced motion, keep wall-clock time accurate once per minute
    const slowInterval = reducedMotion ? window.setInterval(updateAngles, 15000) : undefined;

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (slowInterval) clearInterval(slowInterval);
    };
  }, [reducedMotion]);

  const goldGrad = `vgGold-${uid}`;
  const goldBright = `vgGoldBright-${uid}`;
  const goldDark = `vgGoldDark-${uid}`;
  const dialGrad = `vgDial-${uid}`;
  const steelGrad = `vgSteel-${uid}`;
  const rubyGrad = `vgRuby-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGrad} x1="8%" y1="5%" x2="92%" y2="95%">
          <stop offset="0%" stopColor="#fae6b8" />
          <stop offset="35%" stopColor="#d8b06d" />
          <stop offset="70%" stopColor="#b98a42" />
          <stop offset="100%" stopColor="#7a5722" />
        </linearGradient>

        <linearGradient id={goldBright} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff3d1" />
          <stop offset="50%" stopColor="#e5c17d" />
          <stop offset="100%" stopColor="#9c722e" />
        </linearGradient>

        <linearGradient id={goldDark} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9d7432" />
          <stop offset="100%" stopColor="#4f3814" />
        </linearGradient>

        <radialGradient id={dialGrad} cx="46%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#161c2e" />
          <stop offset="55%" stopColor="#0c101b" />
          <stop offset="100%" stopColor="#06080e" />
        </radialGradient>

        <linearGradient id={steelGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>

        <radialGradient id={rubyGrad} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="55%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#6b0723" />
        </radialGradient>
      </defs>

      {/* Sculpted Case Lugs & Winding Crown (Right 3 o'clock) */}
      <path d="M45 10 L51 19 H69 L75 10 C67 7 53 7 45 10 Z" fill={`url(#${goldDark})`} opacity="0.65" />
      <path d="M45 110 L51 101 H69 L75 110 C67 113 53 113 45 110 Z" fill={`url(#${goldDark})`} opacity="0.65" />

      {/* Fluted Winding Crown at 3 o'clock */}
      <rect x="108" y="53" width="5.5" height="14" rx="2" fill={`url(#${goldGrad})`} />
      <line x1="110" y1="55.5" x2="112.5" y2="55.5" stroke="#3b280c" strokeWidth="0.9" />
      <line x1="110" y1="60" x2="112.5" y2="60" stroke="#3b280c" strokeWidth="0.9" />
      <line x1="110" y1="64.5" x2="112.5" y2="64.5" stroke="#3b280c" strokeWidth="0.9" />

      {/* Chamfered Outer Bezel & Dial Plate */}
      <circle cx="60" cy="60" r="51" fill={`url(#${dialGrad})`} stroke={`url(#${goldGrad})`} strokeWidth="2.4" />
      <circle cx="60" cy="60" r="48.2" stroke={`url(#${goldBright})`} strokeWidth="0.65" opacity="0.7" />
      <circle cx="60" cy="60" r="44.2" stroke={`url(#${goldGrad})`} strokeWidth="1.1" opacity="0.9" />

      {/* Subtle Guilloche Concentric Sunburst Rings */}
      <circle cx="60" cy="60" r="36" stroke={`url(#${goldGrad})`} strokeWidth="0.4" opacity="0.22" strokeDasharray="1.5 2.5" />
      <circle cx="60" cy="60" r="28" stroke={`url(#${goldGrad})`} strokeWidth="0.4" opacity="0.22" />

      {/* Fine 60-Tick Railway Minute Track (Chemin de Fer) */}
      {Array.from({ length: detailed ? 60 : 24 }).map((_, i) => {
        const count = detailed ? 60 : 24;
        const deg = (i * 360) / count;
        const rad = ((deg - 90) * Math.PI) / 180;
        const isHour = detailed ? i % 5 === 0 : i % 2 === 0;
        const isCardinal = detailed ? i % 15 === 0 : i % 6 === 0;
        const rInner = isCardinal ? 39.2 : isHour ? 40.8 : 42.3;
        const rOuter = 44.1;
        return (
          <line
            key={i}
            x1={60 + rInner * Math.cos(rad)}
            y1={60 + rInner * Math.sin(rad)}
            x2={60 + rOuter * Math.cos(rad)}
            y2={60 + rOuter * Math.sin(rad)}
            stroke={isHour ? `url(#${goldBright})` : '#8a7243'}
            strokeWidth={isCardinal ? '1.7' : isHour ? '1.1' : '0.55'}
            strokeLinecap="round"
            opacity={isHour ? 0.95 : 0.65}
          />
        );
      })}

      {/* Geneva Heritage Crest Sovereign Crown at 12 o'clock */}
      <path
        d="M53.5 19.5 L56.2 14.5 L60 17.5 L63.8 14.5 L66.5 19.5 Z"
        fill={`url(#${goldBright})`}
      />

      {/* Central Openworked Calibre Escapement Gear (gently rotating) */}
      <g ref={gearRef} opacity="0.34">
        <circle cx="60" cy="60" r="20" stroke={`url(#${goldGrad})`} strokeWidth="1" strokeDasharray="3 2.2" />
        {[0, 60, 120].map((a) => {
          const r = (a * Math.PI) / 180;
          return (
            <line
              key={a}
              x1={60 - 19 * Math.cos(r)}
              y1={60 - 19 * Math.sin(r)}
              x2={60 + 19 * Math.cos(r)}
              y2={60 + 19 * Math.sin(r)}
              stroke={`url(#${goldGrad})`}
              strokeWidth="0.9"
            />
          );
        })}
      </g>

      {/* Monogram Heritage V & G Architectural Bridge */}
      <path
        d="M44 43 L60 66 L76 43"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.88"
      />
      {detailed && (
        <text
          x="60"
          y="33.5"
          textAnchor="middle"
          fill="#e7c683"
          fontSize="4.8"
          fontFamily="Cinzel, Georgia, serif"
          letterSpacing="1.6"
          opacity="0.9"
        >
          GENÈVE
        </text>
      )}

      {/* Open Tourbillon Aperture at 6 o'clock (cx=60, cy=79) */}
      <g>
        <circle cx="60" cy="79" r="13.5" fill="#070910" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <circle cx="60" cy="79" r="11.2" stroke={`url(#${goldDark})`} strokeWidth="0.6" />

        {/* Oscillating Balance Wheel */}
        <g ref={balanceRef}>
          <circle cx="60" cy="79" r="9" stroke={`url(#${goldBright})`} strokeWidth="1.2" />
          <line x1="51" y1="79" x2="69" y2="79" stroke={`url(#${goldGrad})`} strokeWidth="0.85" />
          <line x1="60" y1="70" x2="60" y2="88" stroke={`url(#${goldGrad})`} strokeWidth="0.85" />
        </g>

        {/* Rotating 3-Spoke Tourbillon Carriage */}
        <g ref={tourbillonRef}>
          {[0, 120, 240].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1="60"
                y1="79"
                x2={60 + 11 * Math.cos(rad)}
                y2={79 + 11 * Math.sin(rad)}
                stroke={`url(#${goldBright})`}
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            );
          })}
          {/* Tourbillon Upper Bridge Jewel */}
          <circle cx="60" cy="79" r="2.1" fill={`url(#${rubyGrad})`} stroke="#f8e1a8" strokeWidth="0.6" />
        </g>

        {/* Horizontal Breguet Tourbillon Bridge Bar */}
        <path d="M44.5 79 H49.5 M70.5 79 H75.5" stroke={`url(#${goldBright})`} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Real-Time Hour Hand (Faceted Dauphine) */}
      <g ref={hourRef}>
        <polygon
          points="60,33 62.6,58 60,64 57.4,58"
          fill={`url(#${goldBright})`}
          stroke="#463110"
          strokeWidth="0.45"
        />
      </g>

      {/* Real-Time Minute Hand (Faceted Long Dauphine) */}
      <g ref={minuteRef}>
        <polygon
          points="60,21 62,59 60,65 58,59"
          fill={`url(#${goldBright})`}
          stroke="#463110"
          strokeWidth="0.45"
        />
      </g>

      {/* Real-Time Sweeping Second Hand (Blued Steel & Gold Counterbalance) */}
      <g ref={secondRef}>
        <line
          x1="60"
          y1="71"
          x2="60"
          y2="18.5"
          stroke={`url(#${steelGrad})`}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <circle cx="60" cy="69.5" r="1.6" fill={`url(#${goldBright})`} />
      </g>

      {/* Central Ruby Chaton Cap */}
      <circle cx="60" cy="60" r="3.4" fill={`url(#${rubyGrad})`} stroke={`url(#${goldBright})`} strokeWidth="1.1" />
      <circle cx="59.1" cy="59.1" r="0.9" fill="#ffe4e6" opacity="0.85" />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, clickable = true }) => {
  const { setIsLogoModalOpen } = useCart();
  const { t } = useLanguage();

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const content = (
    <div className="flex items-center gap-3 group select-none">
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
        <CrestSVG className={iconSizes[size]} />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="font-serif tracking-[0.22em] text-white group-hover:text-[#e8c587] transition-colors whitespace-nowrap font-semibold text-base sm:text-[17px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VAUCHER &amp; GENÈVE
          </span>
          <span className="text-[9px] font-mono tracking-[0.34em] text-[#b8975d] uppercase mt-1 hidden sm:block">
            {t.logo.subtitle}
          </span>
        </div>
      )}
    </div>
  );

  if (!clickable) return content;

  return (
    <button
      type="button"
      onClick={() => setIsLogoModalOpen(true)}
      className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#caa165] rounded-lg cursor-pointer"
      title={t.logo.titleTooltip}
    >
      {content}
    </button>
  );
};
