import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem, Product, Variant } from '../types';

const CART_STORAGE_KEY = 'babaji_achar_cart_v1';
export const PACKAGING_FEE_PER_ITEM = 80;

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: Variant, quantity?: number, isPremiumPackaging?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  togglePremiumPackaging: (productId: string, variantId: string) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  itemsSubtotal: number;
  packagingFeeTotal: number;
  totalItems: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota
    }
  }, [items]);

  const addToCart = (product: Product, variant: Variant, quantity = 1, isPremiumPackaging = false) => {
    const unitPrice = Number(variant.price ?? variant.mrp);
    const pkgFee = isPremiumPackaging ? PACKAGING_FEE_PER_ITEM * quantity : 0;

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === product.id && i.variantId === variant.id
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        const newQty = next[existingIdx].quantity + quantity;
        const usePkg = isPremiumPackaging || Boolean(next[existingIdx].isPremiumPackaging);
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: newQty,
          isPremiumPackaging: usePkg,
          packagingFee: usePkg ? PACKAGING_FEE_PER_ITEM * newQty : 0,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          quantity,
          productName: product.name.en || product.name.hi,
          size: variant.size,
          price: unitPrice,
          mrp: Number(variant.mrp),
          image: product.mainImage,
          isPremiumPackaging,
          packagingFee: pkgFee,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? {
              ...item,
              quantity,
              packagingFee: item.isPremiumPackaging ? PACKAGING_FEE_PER_ITEM * quantity : 0,
            }
          : item
      )
    );
  };

  const togglePremiumPackaging = (productId: string, variantId: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.variantId === variantId) {
          const nextPkg = !item.isPremiumPackaging;
          return {
            ...item,
            isPremiumPackaging: nextPkg,
            packagingFee: nextPkg ? PACKAGING_FEE_PER_ITEM * item.quantity : 0,
          };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
  };

  const clearCart = () => setItems([]);

  const itemsSubtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const packagingFeeTotal = items.reduce((sum, i) => sum + (i.packagingFee || 0), 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        togglePremiumPackaging,
        removeFromCart,
        clearCart,
        itemsSubtotal,
        packagingFeeTotal,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
