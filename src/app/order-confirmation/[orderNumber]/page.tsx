"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Printer,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  User,
  ArrowRight,
} from "lucide-react";

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderNumber = (params?.orderNumber as string) || "";
  const [orderData, setOrderData] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); const [notification, setNotification] = useState<{ whatsappUrl: string; emailUrl: string } | null>(null); useEffect(() => { try { const raw = sessionStorage.getItem("shinePolishLastOrderNotification"); if (raw) { const parsed = JSON.parse(raw); if (parsed.orderNumber === orderNumber) setNotification(parsed); } } catch {} }, [orderNumber]);

  useEffect(() => {
    async function loadOrder() {
      try {
        setLoading(true);
        const res = await fetch(`/api/orders/${orderNumber}`);
        if (!res.ok) throw new Error("Order not found");
        const data = await res.json();
        setOrderData(data.order);
        setItems(data.items || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadOrder();
  }, [orderNumber]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin" />
            <p className="text-xs font-semibold text-slate-500">Retrieving booking receipt...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Booking Reference Not Found</h2>
          <p className="text-xs text-slate-500">We could not locate booking reference {orderNumber}.</p>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-xs inline-block"
          >
            Return to Homepage
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12 flex-1 w-full space-y-8">
        {/* Success Banner */}
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 text-center space-y-4 shadow-xl relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-md shadow-emerald-600/10">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block">
              Booking Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Thank You, {orderData.customerName}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1">
              Your service appointment with Shine &amp; Polish Enterprises has been scheduled. WhatsApp should have opened with your order prefilled - please tap Send there to notify Sahil. If it did not open, use the buttons below.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">
            <span>Booking Reference:</span>
            <span className="text-emerald-800 font-black">{orderData.orderNumber}</span></div>{notification && (<div className="flex flex-wrap items-center justify-center gap-3 pt-2"><a href={notification.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1eb856] text-white font-bold text-xs shadow-sm transition">Send Order to Sahil on WhatsApp</a><a href={notification.emailUrl} className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs transition">Email Order Details</a></div>)}<div className="hidden">
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs flex items-center gap-1.5 transition print:hidden"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Service Receipt</span>
            </button>

            <a
              href="tel:+916362970578"
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Dispatch: +91 6362970578 / +91 9369024820</span>
            </a>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Appointment Logistics */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 pb-2 border-b border-slate-100">
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Appointment Logistics</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Scheduled Date &amp; Window:</span>
                  <span className="font-bold text-slate-900 block text-sm">
                    {orderData.serviceDate} ({orderData.timeSlot})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Service Location:</span>
                  <span className="font-bold text-slate-900 block">
                    {orderData.address}
                    {orderData.apartment ? `, ${orderData.apartment}` : ""}
                  </span>
                  <span className="text-slate-500 block">
                    {orderData.city}, {orderData.postalCode}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Assigned Specialist Crew:</span>
                  <span className="font-bold text-slate-900 block">
                    {orderData.technicianName}
                  </span>
                  <span className="text-emerald-700 font-semibold block text-[11px]">
                    Uniformed, Insured &amp; Background-Checked
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment & Contact Details */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 pb-2 border-b border-slate-100">
              <User className="w-4 h-4 text-emerald-700" />
              <span>Client &amp; Payment Status</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Contact Person:</span>
                <span className="font-bold text-slate-900 block">{orderData.customerName}</span>
                <span className="text-slate-500 block">{orderData.customerPhone}</span>
                <span className="text-slate-500 block">{orderData.customerEmail}</span>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <span className="text-slate-400 block text-[11px]">Payment Mode:</span>
                <span className="font-bold text-slate-900 block capitalize">
                  {orderData.paymentMethod === "cod"
                    ? "Pay On Completion (After Gloss Inspection)"
                    : "Pre-Paid Online via Card"}
                </span>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">
                  {orderData.paymentStatus === "paid" ? "PAID IN FULL" : "PAYABLE ON COMPLETION"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Itemized Invoice List */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <h3 className="font-extrabold text-slate-900 text-base pb-3 border-b border-slate-100 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-emerald-700" />
            <span>Booked Services &amp; Packages</span>
          </h3>

          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm">{item.serviceName}</h4>
                  {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                    <div className="text-xs text-slate-500 space-y-0.5">
                      {Object.entries(item.selectedOptions).map(([k, v]: [string, any]) => (
                        <div key={k}>
                          <span className="text-slate-400 capitalize">{k.replace(/_/g, " ")}: </span>
                          <span className="text-slate-700 font-medium">{String(v)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="text-xs text-slate-400 block">
                    Quantity: {item.quantity} × ₹{item.unitPrice}
                  </span>
                </div>

                <div className="text-right">
                  <span className="font-black text-slate-900 text-sm sm:text-base">
                    ₹{item.totalPrice}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-900">₹{orderData.subtotal}</span>
            </div>
            {orderData.discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Promotional Discount:</span>
                <span>-₹{orderData.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Moisture &amp; Gloss Inspection:</span>
              <span className="text-emerald-700 font-bold">FREE (₹0)</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Amount:</span>
              <span className="text-emerald-800 text-xl">₹{orderData.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Return Button */}
        <div className="text-center pt-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition"
          >
            <span>Return to Shine &amp; Polish Homepage</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
