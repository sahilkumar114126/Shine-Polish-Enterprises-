"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  Check,
} from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    clearCart,
    couponCode,
    discount,
    applyCoupon,
    removeCoupon,
    subtotal,
    totalAmount,
    itemCount,
  } = useCart();

  const [inputCode, setInputCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  if (!isCartOpen) return null;

  const handleApply = (codeToApply?: string) => {
    const code = codeToApply || inputCode;
    if (!code.trim()) return;
    const res = applyCoupon(code);
    setCouponMessage({ text: res.message, isError: !res.success });
    if (res.success) {
      setInputCode("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Service Booking Cart</h3>
                <p className="text-xs text-slate-500">
                  {itemCount} {itemCount === 1 ? "service" : "services"} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-base">Your booking cart is empty</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                    Browse our diamond marble polishing, sofa foam spa, and house cleaning services to schedule your booking.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition"
                >
                  Browse Services
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-3.5">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                    <Image
                      src={item.imageUrl || "/images/marble-polishing-action.jpg"}
                      alt={item.serviceName}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/services/${item.serviceSlug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-bold text-sm text-slate-900 hover:text-emerald-700 line-clamp-1"
                        >
                          {item.serviceName}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Selected options breakdown */}
                      <div className="text-[11px] text-slate-500 mt-1 space-y-0.5">
                        {Object.entries(item.selectedOptions || {}).map(([key, opt]) => (
                          <div key={key} className="truncate">
                            <span className="text-slate-400 capitalize">{key.replace(/_/g, " ")}: </span>
                            <span className="font-medium text-slate-700">{opt.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
                      <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-white text-slate-600 transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-slate-800 w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-white text-slate-600 transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-extrabold text-emerald-800">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                        {item.quantity > 1 && (
                          <span className="block text-[10px] text-slate-400">
                            (₹{item.unitPrice} each)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-3">
              {/* Promo code */}
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. SHINE10)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-hidden focus:border-emerald-600 font-medium uppercase"
                    />
                  </div>
                  <button
                    onClick={() => handleApply()}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold transition"
                  >
                    Apply
                  </button>
                </div>

                {/* Quick coupon tags */}
                {!couponCode && (
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <span>Try:</span>
                    <button
                      onClick={() => handleApply("SHINE10")}
                      className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold hover:bg-emerald-200 transition"
                    >
                      SHINE10 (10% off)
                    </button>
                    <button
                      onClick={() => handleApply("FIRSTSHINE")}
                      className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold hover:bg-emerald-200 transition"
                    >
                      FIRSTSHINE (15% off)
                    </button>
                  </div>
                )}

                {couponMessage && (
                  <p
                    className={`text-xs font-medium ${
                      couponMessage.isError ? "text-rose-600" : "text-emerald-700"
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}

                {couponCode && (
                  <div className="flex items-center justify-between py-1 px-2.5 rounded bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Code {couponCode} applied
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-emerald-700 hover:text-rose-600 font-bold ml-2"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Price summary */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Services Subtotal:</span>
                  <span className="font-semibold text-slate-900">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Promotional Discount:</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>On-Site Inspection &amp; Travel:</span>
                  <span className="text-emerald-700 font-semibold">FREE (₹0)</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>Estimated Total:</span>
                  <span className="text-emerald-800 text-lg">₹{totalAmount}</span>
                </div>
              </div>

              {/* Payment note */}
              <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 text-[11px] text-emerald-900 border border-emerald-200/60">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>Zero Risk Guarantee:</strong> Pay only after inspection and your 100% satisfaction approval.
                </span>
              </div>

              {/* Checkout link */}
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-800/20 transition"
              >
                <span>Proceed to Schedule &amp; Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-800 py-1"
              >
                Continue Browsing Services
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
