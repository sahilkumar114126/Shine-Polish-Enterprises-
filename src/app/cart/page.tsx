"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  ArrowLeft,
  Calendar,
  Clock,
} from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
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
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApply = (codeToApply?: string) => {
    const code = codeToApply || inputCode;
    if (!code.trim()) return;
    const res = applyCoupon(code);
    setCouponMsg({ text: res.message, isError: !res.success });
    if (res.success) setInputCode("");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 flex-1 w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-emerald-700" />
              <span>Your Service Booking Cart</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Review your selected marble polishing, sofa shampooing, and deep cleaning packages before checkout.
            </p>
          </div>

          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-5 max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Your Booking Cart Is Empty</h2>
              <p className="text-xs text-slate-500 mt-1">
                You haven&apos;t added any services yet. Explore our Italian marble diamond polishing, rotary sofa cleaning, and deep residential services.
              </p>
            </div>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition"
            >
              <span>Browse All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Items List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-5">
                    {/* Thumbnail */}
                    <div className="relative w-full sm:w-32 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                      <Image
                        src={item.imageUrl || "/images/marble-polishing-action.jpg"}
                        alt={item.serviceName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info & Options */}
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <Link
                            href={`/services/${item.serviceSlug}`}
                            className="font-extrabold text-slate-900 text-base hover:text-emerald-700 transition"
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

                        {/* Selected Options List */}
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          {Object.entries(item.selectedOptions || {}).map(([key, opt]) => (
                            <div key={key}>
                              <span className="text-slate-400 capitalize">{key.replace(/_/g, " ")}: </span>
                              <strong className="text-slate-800">{opt.label}</strong>
                            </div>
                          ))}
                        </div>

                        {/* Date & Time notice */}
                        {item.scheduledDate && (
                          <div className="flex items-center gap-3 text-[11px] text-emerald-800 mt-2 font-medium">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                              Date: {item.scheduledDate}
                            </span>
                            {item.scheduledTime && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                                {item.scheduledTime}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Quantity & Pricing */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-1 bg-slate-50">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-slate-700 transition font-bold"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold text-slate-900 w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-slate-700 transition font-bold"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-black text-slate-900">
                            ₹{item.unitPrice * item.quantity}
                          </span>
                          {item.quantity > 1 && (
                            <span className="block text-xs text-slate-400">
                              (₹{item.unitPrice} each)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart link */}
              <div className="flex justify-between items-center text-xs">
                <button
                  onClick={clearCart}
                  className="text-slate-400 hover:text-rose-600 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Entire Cart
                </button>
                <span className="text-slate-500 font-medium">
                  {itemCount} total service unit{itemCount > 1 ? "s" : ""}
                </span>
              </div>
            </div>

            {/* Right: Order Summary & Coupon Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 space-y-5 sticky top-28">
                <h3 className="font-extrabold text-slate-900 text-lg">Booking Summary</h3>

                {/* Promo Coupon Box */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Coupon Code"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-hidden focus:border-emerald-600 font-semibold uppercase"
                      />
                    </div>
                    <button
                      onClick={() => handleApply()}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition"
                    >
                      Apply
                    </button>
                  </div>

                  {!couponCode && (
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span>Quick apply:</span>
                      <button
                        onClick={() => handleApply("SHINE10")}
                        className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold hover:bg-emerald-200 transition"
                      >
                        SHINE10
                      </button>
                      <button
                        onClick={() => handleApply("FIRSTSHINE")}
                        className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold hover:bg-emerald-200 transition"
                      >
                        FIRSTSHINE
                      </button>
                    </div>
                  )}

                  {couponMsg && (
                    <p
                      className={`text-xs font-medium ${
                        couponMsg.isError ? "text-rose-600" : "text-emerald-700"
                      }`}
                    >
                      {couponMsg.text}
                    </p>
                  )}

                  {couponCode && (
                    <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                      <span className="flex items-center gap-1.5 font-bold">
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

                {/* Price breakdown */}
                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Services Subtotal:</span>
                    <span className="font-semibold text-slate-900">₹{subtotal}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Promo Discount:</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-600">
                    <span>On-Site Specialist Inspection:</span>
                    <span className="text-emerald-700 font-bold">FREE (₹0)</span>
                  </div>

                  <div className="flex justify-between text-slate-600">
                    <span>Slurry Disposal &amp; Materials:</span>
                    <span className="text-emerald-700 font-bold">Included</span>
                  </div>

                  <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-200">
                    <span>Estimated Total:</span>
                    <span className="text-emerald-800 text-xl">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition"
                >
                  <span>Proceed to Schedule &amp; Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Guarantee notice */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Pay On Completion:</strong> No credit card required to confirm your appointment. Pay after the final gloss inspection.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
