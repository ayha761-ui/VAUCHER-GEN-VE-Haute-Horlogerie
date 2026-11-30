export interface Watch {
  id: string;
  name: string;
  collection: string;
  reference: string;
  priceUSD: number;
  image: string;
  wristShotImage?: string;
  gallery?: string[];
  badge?: string;
  complication: string;
  isSmart?: boolean;
  isWomen?: boolean;
  gender?: 'men' | 'women' | 'unisex';
  smartFeatures?: {
    batteryLifeDays: number;
    connectivity: string;
    sensors: string[];
    os: string;
    encryption: string;
  };
  movement: {
    calibre: string;
    type: string;
    powerReserveHours: number;
    jewels: number;
    frequencyHz: string;
    finishing: string;
  };
  case: {
    material: string;
    diameterMm: number;
    thicknessMm: number;
    bezel: string;
    crystal: string;
    caseback: string;
    waterResistanceBar: number;
  };
  dial: {
    color: string;
    indices: string;
    hands: string;
  };
  strap: {
    material: string;
    clasp: string;
  };
  certification: string;
  description: string;
  inStock: boolean;
  editionLimit?: string;
}

export type LanguageCode = 'ca' | 'es' | 'en' | 'fr';

export type CurrencyCode = 'USD' | 'EUR' | 'CHF' | 'GBP' | 'JPY' | 'AED' | 'SGD' | 'MXN';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  name: string;
  flag: string;
  rate: number;
  format: string;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  engraving?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  specialist?: string;
  location?: string;
  timestamp: string;
}

export interface CustomerOrder {
  orderId: string;
  date: string;
  items: CartItem[];
  currency: CurrencyCode;
  subtotal: number;
  taxesDDP: number;
  shippingCost: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingCountry: string;
  shippingCity: string;
  shippingAddress: string;
  paymentMethod: 'card' | 'swift' | 'crypto' | 'apple_pay';
  trackingNumber: string;
  securityValiseId: string;
  certificateOfOriginNumber: string;
}
