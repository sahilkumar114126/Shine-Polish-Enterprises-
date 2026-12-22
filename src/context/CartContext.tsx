"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface SelectedOptionDetail {
  label: string;
  priceDelta: number;
}

export interface CartItem {
  id: string; // unique identifier (slug + options)
  serviceId: number;
  serviceSlug: string;
  serviceName: string;
  imageUrl: string;
  pricingUnit: string;
  selectedOptions: Record<string, SelectedOptionDetail>;
  unitPrice: number;
  quantity: number;
  scheduledDate?: string;
  scheduledTime?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  couponCode: string;
  discount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  tax: number;
  totalAmount: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "shine_polish_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Hydrate from localStorage once on mount safely
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(parsed);
        }
      }
    } catch (e) {
      console.error("Could not load cart from localStorage", e);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Could not save cart to localStorage", e);
    }
  }, [items]);

  const generateItemId = (
    serviceSlug: string,
    options: Record<string, SelectedOptionDetail>
  ) => {
    const optsKey = Object.entries(options)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v.label}`)
      .join("|");
    return `${serviceSlug}_${optsKey}`;
  };

  const addItem = (item: Omit<CartItem, "id">) => {
    const id = generateItemId(item.serviceSlug, item.selectedOptions);
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + (item.quantity || 1),
          scheduledDate: item.scheduledDate || updated[existingIndex].scheduledDate,
          scheduledTime: item.scheduledTime || updated[existingIndex].scheduledTime,
        };
        return updated;
      }
      return [...prev, { ...item, id }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode("");
    setDiscountPercent(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === "SHINE10" || cleanCode === "GLOSS10") {
      setCouponCode(cleanCode);
      setDiscountPercent(10);
      return { success: true, message: "10% off promotional discount applied!" };
    }
    if (cleanCode === "FIRSTSHINE" || cleanCode === "WELCOME20") {
      setCouponCode(cleanCode);
      setDiscountPercent(15);
      return { success: true, message: "15% Welcome discount applied!" };
    }
    return { success: false, message: "Invalid coupon. Try 'SHINE10' or 'FIRSTSHINE'" };
  };

  const removeCoupon = () => {
    setCouponCode("");
    setDiscountPercent(0);
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const discount = Math.round((subtotal * discountPercent) / 100);
  const tax = 0; // Tax included or 0
  const totalAmount = Math.max(0, subtotal - discount);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        couponCode,
        discount,
        applyCoupon,
        removeCoupon,
        subtotal,
        tax,
        totalAmount,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
