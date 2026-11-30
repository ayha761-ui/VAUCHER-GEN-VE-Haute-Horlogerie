import React, { useState, useEffect, useRef, useMemo } from 'react';

interface WatchImageProps {
  src: string;
  alt: string;
  className?: string;
  reference?: string;
  loading?: 'eager' | 'lazy';
}

function getCandidateUrls(rawSrc: string): string[] {
  if (!rawSrc) return [];
  if (rawSrc.startsWith('data:') || rawSrc.startsWith('blob:')) return [rawSrc];

  const candidates: string[] = [];
  const clean = rawSrc.replace(/^\/+/, '');

  const directPath = rawSrc.startsWith('/') ? rawSrc : `/${clean}`;
  candidates.push(directPath);
  candidates.push(clean);
  candidates.push(`./${clean}`);

  if (clean.startsWith('assets/')) {
    candidates.push(`/src/${clean}`);
    candidates.push(`src/${clean}`);
    candidates.push(`./src/${clean}`);
  } else if (clean.startsWith('src/assets/')) {
    const stripped = clean.replace(/^src\//, '');
    candidates.push(`/${stripped}`);
    candidates.push(stripped);
    candidates.push(`./${stripped}`);
  }

  if (typeof window !== 'undefined') {
    try {
      const urlObj = new URL(clean, window.location.href);
      if (!candidates.includes(urlObj.href)) {
        candidates.push(urlObj.href);
      }
    } catch {
      // Ignore parse error
    }
  }

  return Array.from(new Set(candidates));
}

export const WatchImage: React.FC<WatchImageProps> = ({
  src,
  alt,
  className = '',
  reference = 'HAUTE HORLOGERIE',
  loading = 'eager',
}) => {
  const candidates = useMemo(() => getCandidateUrls(src), [src]);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasFailedAll, setHasFailedAll] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setCandidateIndex(0);
    setHasFailedAll(false);
    setIsLoaded(false);
  }, [src]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [candidateIndex, src]);

  const currentUrl = candidates[candidateIndex] || src;

  const handleError = () => {
    if (candidateIndex < candidates.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setHasFailedAll(true);
    }
  };

  if (hasFailedAll) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0c12] to-[#141824] border border-[#232938] p-5 text-center select-none ${className}`}
      >
        <svg
          className="w-20 h-20 mb-2 text-[#caa165] opacity-85 shrink-0"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="45" stroke="#caa165" strokeWidth="1.5" strokeDasharray="2 3" />
          <circle cx="50" cy="50" r="40" stroke="#caa165" strokeWidth="1.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 50 + 36 * Math.cos(rad);
            const y1 = 50 + 36 * Math.sin(rad);
            const x2 = 50 + 40 * Math.cos(rad);
            const y2 = 50 + 40 * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#caa165"
                strokeWidth={deg % 90 === 0 ? 2 : 1}
              />
            );
          })}
          <line x1="50" y1="50" x2="50" y2="24" stroke="#e4b766" strokeWidth="2" strokeLinecap="round" />
          <line x1="50" y1="50" x2="72" y2="50" stroke="#e4b766" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="3" fill="#caa165" />
          <circle cx="50" cy="68" r="9" stroke="#caa165" strokeWidth="1" />
          <circle cx="50" cy="68" r="2" fill="#c026d3" />
        </svg>

        <span className="font-serif text-xs font-medium text-white tracking-wide truncate max-w-[90%]">
          {alt}
        </span>
        <span className="text-[10px] text-[#caa165] font-mono mt-0.5">
          {reference}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#090b10] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#0d0f17] flex items-center justify-center z-0">
          <div className="w-7 h-7 rounded-full border border-[#2b3142] border-t-[#caa165] animate-spin opacity-60" />
        </div>
      )}

      <img
        ref={imgRef}
        key={currentUrl}
        src={currentUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className="relative z-10 w-full h-full object-cover transition-opacity duration-300 opacity-100"
      />
    </div>
  );
};
