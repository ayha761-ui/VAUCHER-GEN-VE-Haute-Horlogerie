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
import { useLanguage } from '../../context/LanguageContext';
import type { TranslationBundle } from '../../i18n/translations';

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

function getStatusProgress(
  rawStatus: string,
  statuses: TranslationBundle['trackingPage']['statuses']
): StatusProgressConfig {
  const normalized = normalizeText(rawStatus || '');

  if (
    normalized.includes('lliurat') ||
    normalized.includes('entregat') ||
    normalized.includes('entregado') ||
    normalized.includes('delivered') ||
    normalized.includes('livre')
  ) {
    return {
      label: statuses.delivered.label,
      percentage: 100,
      barClass: 'bg-emerald-500',
      badgeTextClass: 'text-emerald-400',
      stepIndex: 2,
      description: statuses.delivered.desc,
    };
  }

  if (
    normalized.includes('transit') ||
    normalized.includes('en cami') ||
    normalized.includes('ruta')
  ) {
    return {
      label: statuses.inTransit.label,
      percentage: 50,
      barClass: 'bg-blue-500',
      badgeTextClass: 'text-blue-400',
      stepIndex: 1,
      description: statuses.inTransit.desc,
    };
  }

  return {
    label: statuses.inWarehouse.label,
    percentage: 10,
    barClass: 'bg-amber-500',
    badgeTextClass: 'text-amber-400',
    stepIndex: 0,
    description: statuses.inWarehouse.desc,
  };
}

const SAMPLE_CODES = ['TRK-001', 'TRK-002', 'TRK-003'] as const;

type ErrorKind = 'empty' | 'notFound' | 'network' | null;

export default function TrackingPage({ onNavigateHome }: TrackingPageProps) {
  const { t } = useLanguage();
  const tp = t.trackingPage;

  const [trackingInput, setTrackingInput] = useState('');
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [errorKind, setErrorKind] = useState<ErrorKind>(null);
  const [isLoading, setIsLoading] = useState(false);

  const performSearch = async (rawCode: string) => {
    const trimmed = rawCode.trim();
    if (!trimmed) {
      setShipment(null);
      setErrorKind('empty');
      return;
    }

    setIsLoading(true);
    setErrorKind(null);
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
        setErrorKind(null);
      } else {
        setShipment(null);
        setErrorKind('notFound');
      }
    } catch {
      setShipment(null);
      setErrorKind('network');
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

  const errorMessage =
    errorKind === 'empty'
      ? tp.emptyInputError
      : errorKind === 'notFound'
        ? tp.notFoundError
        : errorKind === 'network'
          ? tp.networkError
          : null;

  const progress = shipment ? getStatusProgress(shipment.status, tp.statuses) : null;

  const timelineSteps = [
    {
      id: 'warehouse',
      title: tp.statuses.inWarehouse.label,
      percentLabel: '10%',
      Icon: Package,
    },
    {
      id: 'transit',
      title: tp.statuses.inTransit.label,
      percentLabel: '50%',
      Icon: Truck,
    },
    {
      id: 'delivered',
      title: tp.statuses.delivered.label,
      percentLabel: '100%',
      Icon: CheckCircle2,
    },
  ] as const;

  return (
    <section className="min-h-[calc(100vh-14rem)] bg-[#0b0a09] text-[#f6f2ea] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Top Breadcrumb / Back Navigation */}
        <div className="flex items-center justify-between gap-4 border-b border-[#27211b] pb-5">
          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#b2a898] hover:text-[#fbf7ef] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#caa165]" />
            <span>{tp.backToBoutique}</span>
          </a>

          <div className="flex items-center gap-2 text-xs text-[#b2a898]">
            <ShieldCheck className="w-4 h-4 text-[#caa165]" />
            <span>{tp.insuredBadge}</span>
          </div>
        </div>

        {/* Search Header & Form */}
        <div className="space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#caa165]">{tp.eyebrow}</p>
            <h1
              className="text-3xl sm:text-5xl font-medium tracking-tight text-[#fbf7ef] leading-tight"
              style={{ textWrap: 'balance', fontFamily: 'var(--font-serif)' }}
            >
              {tp.title}
            </h1>
            <p className="text-sm sm:text-base text-[#b8ae9f] leading-relaxed">{tp.subtitle}</p>
          </div>

          {/* Search Bar Container */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#141210] border border-[#2a241e] rounded-xl p-4 sm:p-5 space-y-4"
          >
            <label htmlFor="tracking-code-input" className="block text-xs font-medium text-[#e0d7c9]">
              {tp.inputLabel}
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#9b9182] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="tracking-code-input"
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder={tp.inputPlaceholder}
                  autoComplete="off"
                  className="w-full h-12 pl-10 pr-4 bg-[#0e0c0a] border border-[#342c24] focus:border-[#caa165] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#caa165]/30 rounded-lg text-sm text-[#fbf7ef] placeholder:text-[#756b5e] font-mono uppercase tracking-wider transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="h-12 px-7 inline-flex items-center justify-center gap-2 bg-[#caa165] hover:bg-[#d8b177] disabled:opacity-60 disabled:cursor-not-allowed text-[#0b0a09] font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{tp.searchingBtn}</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>{tp.searchBtn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Sample References for Fast Verification */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#9b9182]">
              <span>{tp.sampleCodesLabel}</span>
              {SAMPLE_CODES.map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#5c5347]">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleQuickCode(code)}
                    className="font-mono text-[#e0d7c9] hover:text-[#caa165] underline underline-offset-4 decoration-[#463d33] hover:decoration-[#caa165] transition-colors cursor-pointer"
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
            className="bg-[#141210] border border-[#2a241e] rounded-xl p-6 sm:p-8 space-y-6 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-6 w-40 bg-[#25201b] rounded" />
              <div className="h-5 w-28 bg-[#25201b] rounded" />
            </div>
            <div className="h-3 w-full bg-[#25201b] rounded-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              <div className="h-14 bg-[#1c1814] rounded" />
              <div className="h-14 bg-[#1c1814] rounded" />
              <div className="h-14 bg-[#1c1814] rounded" />
              <div className="h-14 bg-[#1c1814] rounded" />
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
              <p className="text-xs text-red-200/80">{tp.errorHint}</p>
            </div>
          </div>
        )}

        {/* Result Card */}
        {!isLoading && shipment && progress && (
          <article
            aria-label={`${tp.shipmentRefLabel} ${shipment.tracking_code}`}
            className="bg-[#141210] border border-[#2a241e] rounded-xl overflow-hidden"
          >
            {/* Card Header */}
            <div className="px-6 py-5 border-b border-[#27211b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#9b9182]">
                  <span>{tp.shipmentRefLabel}</span>
                  {shipment.client && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#e0d7c9]">
                        <User className="w-3.5 h-3.5 text-[#9b9182]" />
                        {shipment.client}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-2xl font-mono font-semibold tracking-wider text-[#fbf7ef] tabular-nums">
                  {shipment.tracking_code}
                </h2>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <div
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${progress.badgeTextClass}`}
                >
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
                <p className="text-xs text-[#a3998b]">{progress.description}</p>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="px-6 py-6 border-b border-[#27211b] bg-[#110f0d] space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#e0d7c9]">{tp.progressLabel}</span>
                <span className={`font-mono font-semibold tabular-nums ${progress.badgeTextClass}`}>
                  {progress.percentage}% {tp.completedSuffix}
                </span>
              </div>

              {/* Progress Bar Track */}
              <div
                role="progressbar"
                aria-valuenow={progress.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${tp.progressLabel}: ${progress.label} (${progress.percentage}%)`}
                className="w-full h-3 bg-[#241f1a] rounded-full overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${progress.barClass}`}
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>

              {/* 3-Step Timeline Milestones */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {timelineSteps.map((step, index) => {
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
                            : 'border-[#2c251f] bg-[#181512] text-[#6d6458]'
                        }`}
                      >
                        <StepIcon
                          className={`w-4 h-4 ${isReached ? activeIconColor : 'text-[#6d6458]'}`}
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-xs font-medium leading-tight ${
                            isCurrent
                              ? 'text-[#fbf7ef] font-semibold'
                              : isReached
                                ? 'text-[#dfd6c8]'
                                : 'text-[#7e7467]'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-[#8e8476]">
                          {step.percentLabel}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Shipment Metadata Grid (No Nested Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#27211b]">
              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#9b9182]">
                  <MapPin className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{tp.originLabel}</span>
                </div>
                <p className="text-base font-semibold text-[#fbf7ef]">{shipment.origin || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#9b9182]">
                  <Flag className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{tp.destinationLabel}</span>
                </div>
                <p className="text-base font-semibold text-[#fbf7ef]">{shipment.destination || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#9b9182]">
                  <Navigation className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{tp.locationLabel}</span>
                </div>
                <p className="text-base font-semibold text-[#fbf7ef]">{shipment.location || '—'}</p>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#9b9182]">
                  <Calendar className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{tp.etaLabel}</span>
                </div>
                <p className="text-base font-semibold text-[#fbf7ef] font-mono tabular-nums">
                  {shipment.eta || '—'}
                </p>
              </div>
            </div>
          </article>
        )}

        {/* Initial Empty State Guidance */}
        {!isLoading && !shipment && !errorMessage && (
          <div className="border border-dashed border-[#2d261f] rounded-xl p-8 text-center space-y-2">
            <Package className="w-7 h-7 text-[#918677] mx-auto" />
            <p className="text-sm font-medium text-[#e0d7c9]">{tp.emptyStateTitle}</p>
            <p className="text-xs text-[#918677] max-w-md mx-auto">{tp.emptyStateDesc}</p>
          </div>
        )}
      </div>
    </section>
  );
}
