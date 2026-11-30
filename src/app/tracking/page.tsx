'use client';

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Navigation,
  Calendar,
  Flag,
  Package,
  Truck,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ArrowLeft,
  Loader2,
  User,
} from 'lucide-react';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/2d6r4xc960upy';

export interface ShipmentRecord {
  tracking_code: string;
  client?: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
}

interface TrackingPageProps {
  onNavigateHome?: () => void;
}

interface StatusProgressConfig {
  label: string;
  percentage: number;
  barClass: string;
  badgeTextClass: string;
  stepIndex: 0 | 1 | 2;
  description: string;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function getStatusProgress(rawStatus: string): StatusProgressConfig {
  const normalized = normalizeText(rawStatus || '');

  if (normalized.includes('lliurat') || normalized.includes('entregat') || normalized.includes('delivered')) {
    return {
      label: 'Lliurat',
      percentage: 100,
      barClass: 'bg-emerald-500',
      badgeTextClass: 'text-emerald-400',
      stepIndex: 2,
      description: 'Lliurament confirmat a la destinació final.',
    };
  }

  if (normalized.includes('transit') || normalized.includes('en cami') || normalized.includes('ruta')) {
    return {
      label: 'En trànsit',
      percentage: 50,
      barClass: 'bg-blue-500',
      badgeTextClass: 'text-blue-400',
      stepIndex: 1,
      description: 'Enviament en ruta cap al centre de destinació.',
    };
  }

  return {
    label: rawStatus?.trim() || 'En magatzem',
    percentage: 10,
    barClass: 'bg-amber-500',
    badgeTextClass: 'text-amber-400',
    stepIndex: 0,
    description: 'Recepcionat i registrat al centre logístic d’origen.',
  };
}

const TIMELINE_STEPS = [
  {
    id: 'warehouse',
    title: 'En magatzem',
    percentLabel: '10%',
    Icon: Package,
  },
  {
    id: 'transit',
    title: 'En trànsit',
    percentLabel: '50%',
    Icon: Truck,
  },
  {
    id: 'delivered',
    title: 'Lliurat',
    percentLabel: '100%',
    Icon: CheckCircle2,
  },
] as const;

const SAMPLE_CODES = ['TRK-001', 'TRK-002', 'TRK-003'] as const;

export default function TrackingPage({ onNavigateHome }: TrackingPageProps) {
  const [trackingInput, setTrackingInput] = useState('');
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const performSearch = async (rawCode: string) => {
    const trimmed = rawCode.trim();
    if (!trimmed) {
      setShipment(null);
      setErrorMessage('Introdueix un codi de seguiment vàlid per iniciar la cerca.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setShipment(null);

    try {
      const endpoint = `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(trimmed)}`;
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: unknown = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        const record = data[0] as ShipmentRecord;
        setShipment(record);
        setErrorMessage(null);
      } else {
        setShipment(null);
        setErrorMessage('Codi no trobat');
      }
    } catch {
      setShipment(null);
      setErrorMessage('No s’ha pogut connectar amb el servei de seguiment. Torna-ho a provar en uns instants.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void performSearch(trackingInput);
  };

  const handleQuickCode = (code: string) => {
    setTrackingInput(code);
    void performSearch(code);
  };

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const progress = shipment ? getStatusProgress(shipment.status) : null;

  return (
    <section className="min-h-[calc(100vh-14rem)] bg-[#08090c] text-slate-100 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Top Breadcrumb / Back Navigation */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#caa165]" />
            <span>Tornar a la botiga</span>
          </a>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-[#caa165]" />
            <span>Logística Assegurada · Connexió en temps real</span>
          </div>
        </div>

        {/* Search Header & Form */}
        <div className="space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#caa165]">
              Centre de Seguiment d’Enviaments
            </p>
            <h1
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance', fontFamily: 'var(--font-serif)' }}
            >
              Localitza el teu enviament
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Consulta a l’instant l’estat logístic, la ruta assignada i la data prevista de lliurament
              del teu paquet mitjançant el codi de seguiment oficial.
            </p>
          </div>

          {/* Search Bar Container */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#0e121b] border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4"
          >
            <label htmlFor="tracking-code-input" className="block text-xs font-medium text-slate-300">
              Codi de seguiment
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="tracking-code-input"
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Introdueix el codi (ex. TRK-001)"
                  autoComplete="off"
                  className="w-full h-12 pl-10 pr-4 bg-[#080a0f] border border-slate-700/90 focus:border-[#caa165] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#caa165]/30 rounded-lg text-sm text-white placeholder:text-slate-500 font-mono uppercase tracking-wider transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="h-12 px-7 inline-flex items-center justify-center gap-2 bg-[#caa165] hover:bg-[#d8b177] disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Cercant...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Cercar</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Sample References for Fast Verification */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
              <span>Codis de prova disponibles:</span>
              {SAMPLE_CODES.map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                  <button
                    type="button"
                    onClick={() => handleQuickCode(code)}
                    className="font-mono text-slate-300 hover:text-[#caa165] underline underline-offset-4 decoration-slate-700 hover:decoration-[#caa165] transition-colors cursor-pointer"
                  >
                    {code}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </form>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#0e121b] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-6 w-40 bg-slate-800 rounded" />
              <div className="h-5 w-28 bg-slate-800 rounded" />
            </div>
            <div className="h-3 w-full bg-slate-800 rounded-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              <div className="h-14 bg-slate-800/80 rounded" />
              <div className="h-14 bg-slate-800/80 rounded" />
              <div className="h-14 bg-slate-800/80 rounded" />
              <div className="h-14 bg-slate-800/80 rounded" />
            </div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="bg-red-950/40 border border-red-500/50 rounded-xl p-5 flex items-start gap-3.5 text-red-200"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-red-300">{errorMessage}</p>
              <p className="text-xs text-red-200/80">
                Verifica que el codi de seguiment sigui correcte (per exemple, TRK-001, TRK-002 o TRK-003) i torna a fer la cerca.
              </p>
            </div>
          </div>
        )}

        {/* Result Card */}
        {!isLoading && shipment && progress && (
          <article
            aria-label={`Resultat del seguiment ${shipment.tracking_code}`}
            className="bg-[#0e121b] border border-slate-800 rounded-xl overflow-hidden"
          >
            {/* Card Header */}
            <div className="px-6 py-5 border-b border-slate-800/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Referència d’enviament</span>
                  {shipment.client && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {shipment.client}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-2xl font-mono font-semibold tracking-wider text-white tabular-nums">
                  {shipment.tracking_code}
                </h2>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <div className={`inline-flex items-center gap-2 text-sm font-semibold ${progress.badgeTextClass}`}>
                  {progress.percentage === 100 ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : progress.percentage === 50 ? (
                    <Truck className="w-4 h-4 shrink-0" />
                  ) : (
                    <Package className="w-4 h-4 shrink-0" />
                  )}
                  <span>{progress.label}</span>
                  <span className="font-mono tabular-nums">({progress.percentage}%)</span>
                </div>
                <p className="text-xs text-slate-400">{progress.description}</p>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="px-6 py-6 border-b border-slate-800/90 bg-[#0b0e16] space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Progrés de l’enviament</span>
                <span className={`font-mono font-semibold tabular-nums ${progress.badgeTextClass}`}>
                  {progress.percentage}% completat
                </span>
              </div>

              {/* Progress Bar Track */}
              <div
                role="progressbar"
                aria-valuenow={progress.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Estat de l'enviament: ${progress.label} (${progress.percentage}%)`}
                className="w-full h-3 bg-slate-800 rounded-full overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${progress.barClass}`}
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>

              {/* 3-Step Timeline Milestones */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {TIMELINE_STEPS.map((step, index) => {
                  const isReached = index <= progress.stepIndex;
                  const isCurrent = index === progress.stepIndex;
                  const StepIcon = step.Icon;

                  const activeIconColor =
                    progress.percentage === 100
                      ? 'text-emerald-400'
                      : progress.percentage === 50
                        ? 'text-blue-400'
                        : 'text-amber-400';

                  const activeBorder =
                    progress.percentage === 100
                      ? 'border-emerald-500/50 bg-emerald-500/10'
                      : progress.percentage === 50
                        ? 'border-blue-500/50 bg-blue-500/10'
                        : 'border-amber-500/50 bg-amber-500/10';

                  return (
                    <div
                      key={step.id}
                      className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 ${
                        index === 1 ? 'sm:justify-center' : index === 2 ? 'sm:justify-end' : ''
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isReached
                            ? activeBorder
                            : 'border-slate-800 bg-slate-900/60 text-slate-600'
                        }`}
                      >
                        <StepIcon
                          className={`w-4 h-4 ${isReached ? activeIconColor : 'text-slate-600'}`}
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-xs font-medium leading-tight ${
                            isCurrent
                              ? 'text-white font-semibold'
                              : isReached
                                ? 'text-slate-300'
                                : 'text-slate-500'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-slate-500">
                          {step.percentLabel}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Shipment Metadata Grid (No Nested Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/90">
              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>Origen</span>
                </div>
                <p className="text-base font-semibold text-white">{shipment.origin || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Flag className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>Destí</span>
                </div>
                <p className="text-base font-semibold text-white">{shipment.destination || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Navigation className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>Ubicació actual</span>
                </div>
                <p className="text-base font-semibold text-white">{shipment.location || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>Data prevista (ETA)</span>
                </div>
                <p className="text-base font-semibold text-white font-mono tabular-nums">
                  {shipment.eta || '—'}
                </p>
              </div>
            </div>
          </article>
        )}

        {/* Initial Empty State Guidance (Before First Search) */}
        {!isLoading && !shipment && !errorMessage && (
          <div className="border border-dashed border-slate-800 rounded-xl p-8 text-center space-y-2">
            <Package className="w-7 h-7 text-slate-500 mx-auto" />
            <p className="text-sm font-medium text-slate-300">
              Pendent de consulta
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Escriu el teu número d’expedició al cercador superior o selecciona un dels codis de prova per veure’n el recorregut i la barra de progrés.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
