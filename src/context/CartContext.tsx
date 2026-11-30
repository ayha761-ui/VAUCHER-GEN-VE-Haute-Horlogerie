import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Watch } from '../types';
import { WATCHES_CATALOG } from '../data/watches';

interface SupportContextInfo {
  watchName?: string;
  reference?: string;
  price?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotalUSD: number;
  addToCart: (watch: Watch, engraving?: string) => void;
  removeFromCart: (watchId: string) => void;
  updateQuantity: (watchId: string, delta: number) => void;
  clearCart: () => void;
  selectedWatch: Watch | null;
  setSelectedWatch: (watch: Watch | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isSupportOpen: boolean;
  setIsSupportOpen: (open: boolean) => void;
  supportContext: SupportContextInfo;
  setSupportContext: (ctx: SupportContextInfo) => void;
  openConciergeWithWatch: (watch: Watch, formattedPrice: string) => void;
  is3DModalOpen: boolean;
  setIs3DModalOpen: (open: boolean) => void;
  active3DWatch: Watch;
  setActive3DWatch: (watch: Watch) => void;
  open3DViewer: (watch?: Watch) => void;
  isLogoModalOpen: boolean;
  setIsLogoModalOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supportContext, setSupportContext] = useState<SupportContextInfo>({});
  const [is3DModalOpen, setIs3DModalOpen] = useState(false);
  const [active3DWatch, setActive3DWatch] = useState<Watch>(WATCHES_CATALOG[0]);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);

  const addToCart = (watch: Watch, engraving?: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.watch.id === watch.id);
      if (existing) {
        return prev.map((i) =>
          i.watch.id === watch.id
            ? { ...i, quantity: i.quantity + 1, engraving: engraving || i.engraving }
            : i
        );
      }
      return [...prev, { watch, quantity: 1, engraving }];
    });
  };

  const removeFromCart = (watchId: string) => {
    setItems((prev) => prev.filter((i) => i.watch.id !== watchId));
  };

  const updateQuantity = (watchId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.watch.id === watchId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalUSD = items.reduce((sum, i) => sum + i.watch.priceUSD * i.quantity, 0);

  const open3DViewer = (watch?: Watch) => {
    if (watch) {
      setActive3DWatch(watch);
    }
    setIs3DModalOpen(true);
  };

  const openConciergeWithWatch = (watch: Watch, formattedPrice: string) => {
    setSupportContext({
      watchName: watch.name,
      reference: watch.reference,
      price: formattedPrice,
    });
    setIsSupportOpen(true);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotalUSD,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        selectedWatch,
        setSelectedWatch,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isSupportOpen,
        setIsSupportOpen,
        supportContext,
        setSupportContext,
        openConciergeWithWatch,
        is3DModalOpen,
        setIs3DModalOpen,
        active3DWatch,
        setActive3DWatch,
        open3DViewer,
        isLogoModalOpen,
        setIsLogoModalOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
