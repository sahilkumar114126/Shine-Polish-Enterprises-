"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  CreditCard,
  Banknote,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, discount, totalAmount, clearCart } = useCart();

  // Form states
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("Bengaluru / Metro Area");
  const [postalCode, setPostalCode] = useState("560034");
  const [propertyType, setPropertyType] = useState("apartment");
  const [serviceDate, setServiceDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 01:00 PM (Morning Slot)");
  const [specialNotes, setSpecialNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Simulated card states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (items.length === 0) {
      setErrorMessage("Your cart is empty. Please select a service first.");
      return;
    }

    if (!customerName || !customerPhone || !address || !serviceDate) {
      setErrorMessage("Please complete all required fields marked with *.");
      return;
    }

    setIsSubmitting(true); const whatsappWindow = window.open("about:blank", "_blank");

    try {
      const payload = {
        customerName,
        customerEmail,
        customerPhone,
        address,
        apartment,
        city,
        postalCode,
        serviceDate,
        timeSlot,
        propertyType,
        specialNotes,
        paymentMethod,
        items: items.map((i) => ({
          serviceId: i.serviceId,
          serviceName: i.serviceName,
          serviceSlug: i.serviceSlug,
          imageUrl: i.imageUrl,
          selectedOptions: Object.fromEntries(
            Object.entries(i.selectedOptions || {}).map(([k, v]) => [k, v.label])
          ),
          scheduledDate: i.scheduledDate || serviceDate,
          scheduledTime: i.scheduledTime || timeSlot,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          totalPrice: i.unitPrice * i.quantity,
        })),
        subtotal,
        discount,
        tax: 0,
        totalAmount,
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to submit booking");
      }

      const data = await res.json();
      const notificationDetails: OrderNotificationDetails = { orderNumber: data.orderNumber, customerName, customerPhone, customerEmail, location: `${address}${apartment ? `, ${apartment}` : ""}, ${city} - ${postalCode}`, serviceDate, timeSlot, propertyType, paymentMethod, specialNotes, items: items.map((item) => ({ name: item.serviceName, price: item.unitPrice, quantity: item.quantity })), subtotal, discount, totalAmount }; const orderMessage = buildOrderMessage(notificationDetails); const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`; const emailUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`New Order ${data.orderNumber} - Shine & Polish Enterprises`)}&body=${encodeURIComponent(orderMessage)}`; try { sessionStorage.setItem("shinePolishLastOrderNotification", JSON.stringify({ whatsappUrl, emailUrl, orderNumber: data.orderNumber })); } catch {} void notifyOwnerByEmail(notificationDetails, orderMessage); if (whatsappWindow && !whatsappWindow.closed) { whatsappWindow.location.href = whatsappUrl; } else { window.open(whatsappUrl, "_blank", "noopener,noreferrer"); } clearCart();
      router.push(`/order-confirmation/${data.orderNumber}`);
    } catch (err: any) {
      console.error(err); openOwnerNotification({ orderNumber: `SP-WA-${Date.now()}`, customerName, customerPhone, customerEmail, location: `${address}${apartment ? `, ${apartment}` : ""}, ${city} - ${postalCode}`, serviceDate, timeSlot, propertyType, paymentMethod, specialNotes, items: items.map((item) => ({ name: item.serviceName, price: item.unitPrice, quantity: item.quantity })), subtotal, discount, totalAmount }, whatsappWindow); setErrorMessage("Online saving failed, but WhatsApp has opened with your full order prefilled - please tap Send there to notify Sahil and confirm your booking."); return;
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8 text-center space-y-4">
          <div className="max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
            <h2 className="text-xl font-bold text-slate-800">No Services in Cart</h2>
            <p className="text-xs text-slate-500">
              Please choose a service from our catalog before proceeding to checkout.
            </p>
            <Link
              href="/#services"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-xs inline-block"
            >
              Browse Services
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex-1 w-full space-y-8">
        {/* Checkout Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-700">
              Fast 2-Minute Booking
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-0.5">
              Schedule Your Appointment &amp; Confirm Booking
            </h1>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Review Cart</span>
          </Link>
        </div>

        {errorMessage && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmitBooking} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form: Details, Address & Payment */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Customer Contact Details */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                  1
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Contact Information</h3>
                  <p className="text-xs text-slate-500">
                    We will send booking confirmations and technician arrival updates here.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Harrison"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Phone Number (WhatsApp / SMS) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 234-5678"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="email"
                    
                      placeholder="Optional - leave blank if you prefer WhatsApp updates"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Service Address & Property Info */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                  2
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    Service Location &amp; Property Details
                  </h3>
                  <p className="text-xs text-slate-500">
                    Where our specialized technicians and equipment should arrive.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Street Address &amp; House/Building Name *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 742 Evergreen Terrace, Palm Heights Tower"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Apartment / Suite / Floor
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apt 14B, 14th Floor"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    City / Area *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Downtown Metro"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Postal / Zip Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10001"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                  >
                    <option value="apartment">Residential Apartment / Flat</option>
                    <option value="independent_house">Independent House / Duplex</option>
                    <option value="villa">Luxury Penthouse / Villa</option>
                    <option value="commercial_office">Commercial Office / Showroom</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 3. Appointment Date & Time Window */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                  3
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    Appointment Date &amp; Arrival Window
                  </h3>
                  <p className="text-xs text-slate-500">
                    We arrive promptly within your selected window and send a 30-minute advance notice.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Service Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={serviceDate}
                      onChange={(e) => setServiceDate(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Arrival Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                    >
                      <option value="08:00 AM - 12:00 PM (Early Morning)">
                        08:00 AM - 12:00 PM (Early Morning)
                      </option>
                      <option value="09:00 AM - 01:00 PM (Morning Slot)">
                        09:00 AM - 01:00 PM (Morning Slot)
                      </option>
                      <option value="01:00 PM - 05:00 PM (Afternoon Slot)">
                        01:00 PM - 05:00 PM (Afternoon Slot)
                      </option>
                      <option value="04:00 PM - 08:00 PM (Evening Slot)">
                        04:00 PM - 08:00 PM (Evening Slot)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Special Notes / Instructions for Technicians (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Service elevator available, please enter from gate 2, pets at home, focus on dining area marble stains..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>

            {/* 4. Payment Method */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                  4
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    Payment Preference
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pay safely on completion or pay online in advance.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {/* Pay on Completion Option */}
                <label
                  className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition ${
                    paymentMethod === "cod"
                      ? "bg-emerald-50/70 border-emerald-600"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="mt-1 accent-emerald-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">
                        Pay on Completion (Cash / Card / Check)
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Most Popular • 0 Risk
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Pay our lead technician directly after your final inspection with our gloss meter. No advance payment required.
                    </p>
                  </div>
                </label>

                {/* Card Payment Option */}
                <label
                  className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition ${
                    paymentMethod === "card"
                      ? "bg-emerald-50/70 border-emerald-600"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="mt-1 accent-emerald-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">
                        Credit / Debit Card (Online Pre-Payment)
                      </span>
                      <CreditCard className="w-4 h-4 text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Instant 256-bit encrypted confirmation via simulated card payment.
                    </p>

                    {paymentMethod === "card" && (
                      <div className="mt-3 pt-3 border-t border-emerald-200/60 grid grid-cols-2 gap-2">
                        <div className="col-span-2">
                          <input
                            type="text"
                            placeholder="Card Number (4242 •••• •••• 4242)"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="CVC"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Order Summary */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xl sticky top-28">
              <h3 className="font-extrabold text-slate-900 text-base pb-3 border-b border-slate-100">
                Selected Booking Items ({items.length})
              </h3>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-200">
                      <Image
                        src={item.imageUrl || "/images/marble-polishing-action.jpg"}
                        alt={item.serviceName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-bold text-slate-900 block truncate">
                        {item.serviceName}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        Qty: {item.quantity} × ₹{item.unitPrice}
                      </span>
                    </div>
                    <div className="font-extrabold text-slate-900">
                      ₹{item.unitPrice * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price calculations */}
              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-900">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount:</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Inspection &amp; Travel:</span>
                  <span className="text-emerald-700 font-bold">FREE (₹0)</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-200">
                  <span>Total Payable:</span>
                  <span className="text-emerald-800 text-xl">₹{totalAmount}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition disabled:opacity-60"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? "Confirming Booking..."
                    : `Confirm Booking (₹${totalAmount})`}
                </span>
              </button>

              <div className="p-3 rounded-xl bg-slate-50 text-[11px] text-slate-600 space-y-1.5 border border-slate-100">
                <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>After confirming, WhatsApp opens with your order prefilled - tap Send to notify Sahil (100% Gloss Reflection Guarantee)</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  By confirming, you agree to our standard on-site service terms. Free cancellation up to 2 hours before arrival.
                </p>
              </div>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}


// Owner order notifications (no paid keys required).
// WhatsApp is the primary channel: submitting opens wa.me with the full
// order prefilled for Sahil; the customer taps Send in WhatsApp.
// Email is best-effort via the free FormSubmit AJAX endpoint (the owner
// must click the one-time activation link FormSubmit emails on first use).
const OWNER_WHATSAPP_NUMBER = "919369024820";
const OWNER_EMAIL = "shinepolishenterprises@gmail.com";

type OrderNotificationDetails = {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  location: string;
  serviceDate: string;
  timeSlot: string;
  propertyType: string;
  paymentMethod: string;
  specialNotes: string;
  items: { name: string; price: number; quantity: number; unit?: string }[];
  subtotal: number;
  discount: number;
  totalAmount: number;
};

function buildOrderMessage(d: OrderNotificationDetails): string {
  const paymentLabel =
    d.paymentMethod === "cod"
      ? "Cash on Delivery (Cash)"
      : d.paymentMethod === "card"
        ? "Card (pay by card after service)"
        : d.paymentMethod;
  const serviceLines = d.items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity}${item.unit ? ` ${item.unit}` : ""} - Rs.${(item.price * item.quantity).toLocaleString("en-IN")}`
  );
  return [
    "*New Order - Shine & Polish Enterprises*",
    `Order ID: ${d.orderNumber}`,
    "",
    "*Customer Details*",
    `Name: ${d.customerName}`,
    `Phone: ${d.customerPhone}`,
    `Email: ${d.customerEmail || "Not provided"}`,
    `Location: ${d.location}`,
    `Property Type: ${d.propertyType}`,
    "",
    "*Service Booked*",
    ...serviceLines,
    `Service Date: ${d.serviceDate}`,
    `Time Slot: ${d.timeSlot}`,
    "",
    "*Payment*",
    `Payment Method: ${paymentLabel}`,
    `Subtotal: Rs.${d.subtotal.toLocaleString("en-IN")}`,
    ...(d.discount > 0 ? [`Discount: -Rs.${d.discount.toLocaleString("en-IN")}`] : []),
    `*Total Amount: Rs.${d.totalAmount.toLocaleString("en-IN")}*`,
    ...(d.specialNotes ? ["", `Special Notes: ${d.specialNotes}`] : []),
    "",
    "Please confirm this booking. Thank you!",
  ].join("\n");
}

async function notifyOwnerByEmail(d: OrderNotificationDetails, message: string) {
  try {
    await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New Order ${d.orderNumber} - Shine & Polish Enterprises`,
        _template: "table",
        _captcha: "false",
        name: d.customerName,
        email: d.customerEmail || OWNER_EMAIL,
        phone: d.customerPhone,
        location: d.location,
        payment: d.paymentMethod === "cod" ? "Cash on Delivery (Cash)" : "Card",
        total: `Rs.${d.totalAmount.toLocaleString("en-IN")}`,
        message,
      }),
      keepalive: true,
    });
  } catch {
    // Best-effort only: WhatsApp notification is the primary channel.
  }
}


function openOwnerNotification(d: OrderNotificationDetails, whatsappWindow: Window | null) {
  const orderMessage = buildOrderMessage(d);
  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`;
  const emailUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`New Order ${d.orderNumber} - Shine & Polish Enterprises`)}&body=${encodeURIComponent(orderMessage)}`;
  try {
    sessionStorage.setItem("shinePolishLastOrderNotification", JSON.stringify({ whatsappUrl, emailUrl, orderNumber: d.orderNumber }));
  } catch {}
  void notifyOwnerByEmail(d, orderMessage);
  if (whatsappWindow && !whatsappWindow.closed) {
    whatsappWindow.location.href = whatsappUrl;
  } else {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }
}
