import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { CurrencyCode, CustomerOrder } from '../types';
import { playLuxuryChime } from '../utils/audio';
import { FORMSPREE_ENDPOINT, submitToFormspree } from '../config/siteConfig';
import {
  X,
  CreditCard,
  Landmark,
  Bitcoin,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Globe,
  Lock,
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const { items, subtotalUSD, clearCart, isCheckoutOpen, setIsCheckoutOpen } = useCart();
  const { currentCurrency, setCurrency, allCurrencies, formatPrice, convertPrice } = useCurrency();
  const { t, locale, language } = useLanguage();

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'swift' | 'crypto' | 'apple_pay'>(
    'card'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingCountry, setShippingCountry] = useState(t.checkout.fields.defaultCountry);
  const [shippingCity, setShippingCity] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setShippingCountry(t.checkout.fields.defaultCountry);
  }, [language, t.checkout.fields.defaultCountry]);

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMsg('');
    setIsCheckoutOpen(false);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !shippingCity.trim() ||
      !shippingAddress.trim()
    ) {
      setErrorMsg(t.checkout.validationError);
      return;
    }

    setErrorMsg('');
    setIsProcessing(true);

    const convertedTotal = convertPrice(subtotalUSD);
    const order: CustomerOrder = {
      orderId: `VG-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      items: [...items],
      currency: currentCurrency,
      subtotal: convertedTotal,
      taxesDDP: 0,
      shippingCost: 0,
      total: convertedTotal,
      customerName,
      customerEmail,
      customerPhone,
      shippingCountry,
      shippingCity,
      shippingAddress,
      paymentMethod,
      trackingNumber: `FG-ARMOR-${Math.floor(10000000 + Math.random() * 90000000)}`,
      securityValiseId: `CH-GVA-${Math.floor(1000 + Math.random() * 9000)}`,
      certificateOfOriginNumber: `POINCON-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    try {
      await submitToFormspree({
        formType: 'Boutique Order Checkout',
        orderId: order.orderId,
        trackingNumber: order.trackingNumber,
        name: customerName.trim(),
        email: customerEmail.trim(),
        phone: customerPhone.trim(),
        country: shippingCountry.trim(),
        city: shippingCity.trim(),
        address: shippingAddress.trim(),
        paymentMethod,
        currency: currentCurrency,
        totalFormatted: formatPrice(subtotalUSD),
        items: items
          .map(
            (i) =>
              `${i.watch.name} (${i.watch.reference}) x${i.quantity}${i.engraving ? ` [Gravat: ${i.engraving}]` : ''}`
          )
          .join(' | '),
      });
    } catch {
      // Keep confirmation resilient if external network request is blocked
    }

    playLuxuryChime();
    setIsProcessing(false);
    setConfirmedOrder(order);
    clearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#141210] border border-[#2f2821] rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#a3998b] hover:text-[#fbf7ef] bg-[#1c1814]/90 hover:bg-[#27211b] rounded-full border border-[#342c24] transition-colors cursor-pointer"
          aria-label={t.checkout.closeLabel}
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedOrder ? (
          <div className="p-7 sm:p-10 text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-[#caa165]/15 border border-[#caa165]/50 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#caa165]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#caa165]">
                {t.checkout.confirmedEyebrow}
              </span>
              <h2 className="font-serif text-3xl text-[#fbf7ef]">
                {t.checkout.thankYou} {confirmedOrder.customerName}
              </h2>
              <p className="text-xs sm:text-sm text-[#cec5b7] max-w-lg mx-auto">
                {t.checkout.confirmedDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left bg-[#1a1613] border border-[#2f2821] rounded-xl p-5 text-xs">
              <div>
                <span className="text-[10px] font-mono text-[#918677] block uppercase">
                  {t.checkout.orderRefLabel}
                </span>
                <span className="font-mono text-[#fbf7ef] font-bold">{confirmedOrder.orderId}</span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#918677] block uppercase">
                  {t.checkout.valiseTrackingLabel}
                </span>
                <span className="font-mono text-[#caa165] font-bold">
                  {confirmedOrder.trackingNumber}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#918677] block uppercase">
                  {t.checkout.certificateLabel}
                </span>
                <span className="font-mono text-[#fbf7ef] font-bold">
                  {confirmedOrder.certificateOfOriginNumber}
                </span>
              </div>
            </div>

            <div className="text-xs text-[#b2a898]">
              {t.checkout.destinationPrefix}{' '}
              <strong className="text-[#fbf7ef]">
                {confirmedOrder.shippingCity}, {confirmedOrder.shippingCountry}
              </strong>{' '}
              · {t.checkout.settledIn}{' '}
              <strong className="text-[#caa165]">{confirmedOrder.currency}</strong>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="px-7 py-3 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] text-[#0b0a09] font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
            >
              {t.checkout.backToBoutique}
            </button>
          </div>
        ) : (
          <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#27211b]">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#caa165]">
                  {t.checkout.gatewayEyebrow}
                </span>
                <h2 className="font-serif text-2xl text-[#fbf7ef] mt-1">{t.checkout.title}</h2>
              </div>

              {/* Currency Selector inside Checkout */}
              <div className="space-y-2">
                <label className="text-xs text-[#e0d7c9] flex items-center gap-1.5 font-medium">
                  <Globe className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{t.checkout.currencyLabel}</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {allCurrencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code as CurrencyCode)}
                      className={`py-2 px-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                        c.code === currentCurrency
                          ? 'bg-[#caa165] text-[#0b0a09] font-bold border-[#caa165]'
                          : 'bg-[#1a1714] text-[#cfc6b8] border-[#2e2821] hover:border-[#caa165]/50'
                      }`}
                    >
                      <span>{c.flag}</span>
                      <span>{c.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div className="space-y-2">
                <span className="text-xs text-[#e0d7c9] font-medium block">
                  {t.checkout.paymentMethodLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#caa165]/15 border-[#caa165] text-[#caa165]'
                        : 'bg-[#1a1714] border-[#2e2821] text-[#b2a898] hover:text-[#fbf7ef]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{t.checkout.methods.card}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('swift')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      paymentMethod === 'swift'
                        ? 'bg-[#caa165]/15 border-[#caa165] text-[#caa165]'
                        : 'bg-[#1a1714] border-[#2e2821] text-[#b2a898] hover:text-[#fbf7ef]'
                    }`}
                  >
                    <Landmark className="w-4 h-4" />
                    <span>{t.checkout.methods.swift}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      paymentMethod === 'crypto'
                        ? 'bg-[#caa165]/15 border-[#caa165] text-[#caa165]'
                        : 'bg-[#1a1714] border-[#2e2821] text-[#b2a898] hover:text-[#fbf7ef]'
                    }`}
                  >
                    <Bitcoin className="w-4 h-4" />
                    <span>{t.checkout.methods.crypto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      paymentMethod === 'apple_pay'
                        ? 'bg-[#caa165]/15 border-[#caa165] text-[#caa165]'
                        : 'bg-[#1a1714] border-[#2e2821] text-[#b2a898] hover:text-[#fbf7ef]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>{t.checkout.methods.apple_pay}</span>
                  </button>
                </div>
              </div>

              {/* Client & Delivery Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div>
                  <label className="text-[#b2a898] block mb-1">{t.checkout.fields.nameLabel}</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.checkout.fields.namePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#b2a898] block mb-1">{t.checkout.fields.emailLabel}</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder={t.checkout.fields.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#b2a898] block mb-1">{t.checkout.fields.phoneLabel}</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.checkout.fields.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#b2a898] block mb-1">
                    {t.checkout.fields.countryLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#b2a898] block mb-1">{t.checkout.fields.cityLabel}</label>
                  <input
                    type="text"
                    required
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder={t.checkout.fields.cityPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#b2a898] block mb-1">
                    {t.checkout.fields.addressLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder={t.checkout.fields.addressPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-lg text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-950/50 border border-red-700/60 text-xs text-red-200">
                  {errorMsg}
                </div>
              )}
            </div>

            {/* Right Summary */}
            <div className="lg:col-span-5 bg-[#0e0c0a] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif text-lg text-[#fbf7ef] border-b border-[#27211b] pb-2">
                  {t.checkout.summaryHeading} ({items.length})
                </h3>

                <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.watch.id}
                      className="flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="text-[#fbf7ef] font-medium">{item.watch.name}</div>
                        <div className="text-[10px] font-mono text-[#9b9182]">
                          {t.checkout.qtyLabel} {item.quantity}{' '}
                          {item.engraving ? `· ${t.checkout.engravingLabel} ${item.engraving}` : ''}
                        </div>
                      </div>
                      <span className="font-mono text-[#fbf7ef] font-semibold tabular-nums shrink-0">
                        {formatPrice(item.watch.priceUSD * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#27211b] space-y-2 text-xs">
                  <div className="flex justify-between text-[#b2a898]">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#caa165]" />
                      <span>{t.checkout.transportLabel}</span>
                    </span>
                    <span className="text-[#caa165] font-mono">{t.checkout.included}</span>
                  </div>
                  <div className="flex justify-between text-[#b2a898]">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#caa165]" />
                      <span>{t.checkout.dutiesLabel}</span>
                    </span>
                    <span className="text-[#caa165] font-mono">{t.checkout.covered100}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-[#27211b]">
                    <span className="font-serif text-base text-[#fbf7ef]">
                      {t.checkout.totalAmount} ({currentCurrency})
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#caa165] tabular-nums">
                      {formatPrice(subtotalUSD)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={isProcessing || items.length === 0}
                  className="w-full py-3.5 px-5 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] disabled:opacity-50 text-[#0b0a09] font-semibold text-sm rounded-xl shadow-xl transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isProcessing ? t.checkout.submittingBtn : t.checkout.submitBtn}</span>
                </button>
                <p className="text-[10px] text-center text-[#918677] font-mono">
                  {t.checkout.securityNote}
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
