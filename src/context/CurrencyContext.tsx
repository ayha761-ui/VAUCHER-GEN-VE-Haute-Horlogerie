import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CurrencyCode, CurrencyInfo } from '../types';

const DEFAULT_CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  EUR: { code: 'EUR', rate: 0.92, symbol: '€', name: 'Euro', flag: '🇪🇺', format: 'ca-ES' },
  CHF: { code: 'CHF', rate: 0.88, symbol: 'CHF', name: 'Franc Suís', flag: '🇨🇭', format: 'de-CH' },
  USD: { code: 'USD', rate: 1.0, symbol: '$', name: 'Dòlar EUA', flag: '🇺🇸', format: 'en-US' },
  GBP: { code: 'GBP', rate: 0.79, symbol: '£', name: 'Lliura Esterlina', flag: '🇬🇧', format: 'en-GB' },
  JPY: { code: 'JPY', rate: 154.5, symbol: '¥', name: 'Ien Japonès', flag: '🇯🇵', format: 'ja-JP' },
  AED: { code: 'AED', rate: 3.67, symbol: 'AED', name: 'Dírham dels EAU', flag: '🇦🇪', format: 'ar-AE' },
  SGD: { code: 'SGD', rate: 1.34, symbol: 'S$', name: 'Dòlar de Singapur', flag: '🇸🇬', format: 'en-SG' },
  MXN: { code: 'MXN', rate: 18.25, symbol: 'MX$', name: 'Pes Mexicà', flag: '🇲🇽', format: 'es-MX' },
};

interface CurrencyContextType {
  currentCurrency: CurrencyCode;
  currencyInfo: CurrencyInfo;
  allCurrencies: CurrencyInfo[];
  setCurrency: (code: CurrencyCode) => void;
  convertPrice: (priceUSD: number) => number;
  formatPrice: (priceUSD: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currencies, setCurrencies] = useState<Record<CurrencyCode, CurrencyInfo>>(DEFAULT_CURRENCIES);
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>('EUR');

  useEffect(() => {
    fetch('/api/currencies')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          const updated: Record<string, CurrencyInfo> = {};
          for (const [code, info] of Object.entries(data.rates)) {
            const typed = info as Omit<CurrencyInfo, 'code'>;
            updated[code] = { ...typed, code: code as CurrencyCode };
          }
          setCurrencies(updated as Record<CurrencyCode, CurrencyInfo>);
        }
      })
      .catch(() => {
        // Fallback smoothly to default official rates
      });
  }, []);

  const currencyInfo = currencies[currentCurrency] || DEFAULT_CURRENCIES.EUR;
  const allCurrencies = Object.values(currencies);

  const convertPrice = (priceUSD: number): number => {
    const raw = priceUSD * currencyInfo.rate;
    if (currencyInfo.code === 'JPY') {
      return Math.round(raw / 100) * 100;
    }
    return Math.round(raw);
  };

  const formatPrice = (priceUSD: number): string => {
    const converted = convertPrice(priceUSD);
    try {
      const formattedNum = new Intl.NumberFormat(currencyInfo.format || 'ca-ES', {
        maximumFractionDigits: 0,
      }).format(converted);
      return `${formattedNum} ${currencyInfo.symbol}`;
    } catch {
      return `${converted.toLocaleString()} ${currencyInfo.symbol}`;
    }
  };

  return (
    <CurrencyContext.Provider
      value={{
        currentCurrency,
        currencyInfo,
        allCurrencies,
        setCurrency: setCurrentCurrency,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
};
