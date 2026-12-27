"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, Star, X } from "lucide-react";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Expanded Quick Options */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-3.5 space-y-2 mb-1 w-64 animate-in fade-in slide-in-from-bottom-2 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 font-bold text-slate-900">
            <span>Shine &amp; Polish Helpdesk</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Rate highlight */}
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-900 font-bold text-[11px] border border-emerald-200">
            Marble Polish: ₹60 / Sq. Ft Flat Rate
          </div>

          {/* WhatsApp Direct */}
          <a
            href="https://wa.me/916362970578?text=Hi%20Shine%20%26%20Polish%20Enterprises%2C%20I%20want%20to%20inquire%20about%20Marble%20Polishing%20at%20%E2%82%B950%2Fsq.ft%20or%20Cleaning%20Services."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Call Directly */}
          <a
            href="tel:+916362970578"
            className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Call +91 6362970578 / +91 9369024820</span>
          </a>

          {/* Google Business Page */}
          <a
            href="https://share.google/JsvAflZCEwBoBI2r0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold border border-amber-200 transition text-[11px]"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>Google Business (4.9 ★)</span>
          </a>

          {/* Instagram Page */}
          <a
            href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-900 font-bold border border-pink-200 transition text-[11px]"
          >
            <svg className="w-3.5 h-3.5 fill-current text-pink-600" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>Instagram Page</span>
          </a>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Contact Shine & Polish Enterprises"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-2xl transition-all transform hover:scale-105 border-2 border-white ring-4 ring-emerald-600/20"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <Phone className="w-4 h-4" />
        <span>+91 6362970578 / +91 9369024820 / WhatsApp</span>
      </button>
    </div>
  );
}
