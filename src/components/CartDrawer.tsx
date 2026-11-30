import React from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { WatchImage } from './WatchImage';
import { X, ShoppingBag, Trash2, Plus, Minus, ShieldCheck, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    items,
    totalItems,
    subtotalUSD,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
  } = useCart();
  const { formatPrice, currencyInfo } = useCurrency();
  const { t, localizeWatch } = useLanguage();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#0a0c12] border-l border-[#222838] h-full flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#1d2230] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#caa165]" />
            <div>
              <h2 className="font-serif text-xl text-white font-medium">{t.cart.title}</h2>
              <span className="text-[11px] font-mono text-[#8892a4]">
                {totalItems} {totalItems === 1 ? t.cart.singularPiece : t.cart.pluralPieces} ·{' '}
                {currencyInfo.code}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-[#8c95a6] hover:text-white bg-[#131724] rounded-full border border-[#242b3d] transition-colors cursor-pointer"
            aria-label={t.cart.closeLabel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 divide-y divide-[#181d29]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14 space-y-4">
              <div className="p-4 rounded-full bg-[#111520] border border-[#212738]">
                <ShoppingBag className="w-8 h-8 text-[#caa165]/70" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg text-white">{t.cart.emptyTitle}</h3>
                <p className="text-xs text-[#8892a4] max-w-xs">{t.cart.emptyDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-4 py-2 bg-[#171b26] hover:bg-[#202534] text-[#caa165] text-xs font-medium rounded-lg border border-[#2c3344] transition-colors cursor-pointer"
              >
                {t.cart.emptyBtn}
              </button>
            </div>
          ) : (
            items.map((item) => {
              const localized = localizeWatch(item.watch);
              return (
                <div key={item.watch.id} className="py-5 flex gap-4">
                  <div className="w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-[#222736]">
                    <WatchImage
                      src={localized.image}
                      alt={localized.name}
                      reference={localized.reference}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-medium text-white font-serif leading-snug">
                          {localized.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.watch.id)}
                          className="text-[#677080] hover:text-red-400 p-1 transition-colors cursor-pointer"
                          title={t.cart.removeTitle}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-[10px] font-mono text-[#caa165] block mt-0.5">
                        {localized.reference}
                      </span>
                      {item.engraving && (
                        <span className="text-[10px] font-mono text-[#9ba5b8] block mt-0.5">
                          {t.cart.engravingPrefix} "{item.engraving}"
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="flex items-center gap-1 bg-[#121622] border border-[#252b3d] rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.watch.id, -1)}
                          className="p-1 text-[#9aa4b6] hover:text-white transition-colors cursor-pointer"
                          aria-label={t.cart.decreaseQty}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-mono text-xs text-white tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.watch.id, 1)}
                          className="p-1 text-[#9aa4b6] hover:text-white transition-colors cursor-pointer"
                          aria-label={t.cart.increaseQty}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold text-white tabular-nums">
                        {formatPrice(item.watch.priceUSD * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Subtotal & Checkout */}
        {items.length > 0 && (
          <div className="p-5 sm:p-6 bg-[#0d1018] border-t border-[#1e2433] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#9aa4b6]">
                <span>{t.cart.custodyLabel}</span>
                <span className="text-[#caa165] font-mono">{t.cart.includedCourtesy}</span>
              </div>
              <div className="flex items-center justify-between text-base font-medium text-white pt-1.5 border-t border-[#1a202e]">
                <span className="font-serif">
                  {t.cart.totalIn} {currencyInfo.code}
                </span>
                <span className="font-mono text-xl font-bold text-[#caa165] tabular-nums">
                  {formatPrice(subtotalUSD)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] hover:from-[#c2903b] hover:to-[#e2b564] text-black font-semibold text-sm rounded-xl shadow-xl transition-transform active:scale-95 cursor-pointer"
            >
              <span>{t.cart.proceedBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#7e8799] font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#caa165]" />
              <span>{t.cart.guaranteeNote}</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
