"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  ShoppingBag,
  Phone,
  Clock,
  Menu,
  X,
  Layers,
  Armchair,
  Home,
  CheckCircle2,
  Mail,
  Star,
} from "lucide-react";

export default function Navbar() {
  const { itemCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner with Phone, Email, Google & Instagram */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-center sm:text-left">
            <span className="flex items-center gap-1 text-emerald-400 font-extrabold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Marble Polish Rate: ₹60 / Sq. Ft
            </span>

            <a
              href="https://share.google/JsvAflZCEwBoBI2r0"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 text-amber-300 hover:text-amber-200 transition font-semibold"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>Google Verified Business: 4.9 ★</span>
            </a>

            <span className="hidden md:inline text-slate-500">|</span>

            <a
              href="mailto:shinepolishenterprises@gmail.com"
              className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-white transition"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>shinepolishenterprises@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-pink-400 hover:text-pink-300 font-semibold transition"
              title="Follow Shine & Polish Enterprises on Instagram"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>Instagram</span>
            </a>

            {/* Direct Phone Call */}
            <a
              href="tel:+916362970578"
              className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-extrabold bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 6362970578 / +91 9369024820</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 block leading-tight">
              Shine &amp; Polish
            </span>
            <span className="text-[11px] tracking-widest uppercase font-semibold text-emerald-700 block -mt-0.5">
              Enterprises
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700">
          <Link
            href="/#services"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 transition"
          >
            All Services
          </Link>
          <Link
            href="/services/marble-polishing-service"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 flex items-center gap-1.5 transition"
          >
            <Layers className="w-4 h-4 text-emerald-600" />
            Marble Polish (₹60/sq.ft)
          </Link>
          <Link
            href="/services/sofa-cleaning-service"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 flex items-center gap-1.5 transition"
          >
            <Armchair className="w-4 h-4 text-emerald-600" />
            Sofa Cleaning
          </Link>
          <Link
            href="/services/house-cleaning-service"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 flex items-center gap-1.5 transition"
          >
            <Home className="w-4 h-4 text-emerald-600" />
            House Cleaning
          </Link>
          <Link
            href="/#gallery"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 transition"
          >
            Real Work
          </Link>
          <Link
            href="/#quote"
            className="px-3.5 py-2 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 transition"
          >
            ₹60 Calculator
          </Link>
        </nav>

        {/* Right Action: Cart & Book Button */}
        <div className="flex items-center gap-3">
          {/* WhatsApp / Call quick link */}
          <a
            href="https://wa.me/916362970578?text=Hi%20Shine%20%26%20Polish%20Enterprises%2C%20I%20want%20to%20inquire%20about%20Marble%20Polishing%20%28%E2%82%B950%2Fsq.ft%29%20%2F%20Cleaning%20Services."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>WhatsApp Us</span>
          </a>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="View Shopping Cart"
            className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 text-slate-800 font-semibold transition"
          >
            <ShoppingBag className="w-5 h-5 text-emerald-700" />
            <span className="hidden sm:inline text-sm">Booking Cart</span>
            {itemCount > 0 && (
              <span className="min-w-[20px] h-5 px-1.5 bg-emerald-600 text-white rounded-full text-xs flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </button>

          <Link
            href="/#services"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl shadow-sm transition"
          >
            <Sparkles className="w-4 h-4" />
            Book a Service
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 text-sm font-medium">
          {/* Quick Rate Banner */}
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-bold flex items-center justify-between">
            <span>Marble Polishing Rate:</span>
            <span className="text-emerald-700 font-extrabold">₹60 / sq. ft</span>
          </div>

          <Link
            href="/#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            All Services &amp; Packages
          </Link>
          <Link
            href="/services/marble-polishing-service"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            <Layers className="w-4 h-4 text-emerald-600" />
            Marble Diamond Polishing (₹60/sq.ft)
          </Link>
          <Link
            href="/services/sofa-cleaning-service"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            <Armchair className="w-4 h-4 text-emerald-600" />
            Sofa Deep Foam Cleaning
          </Link>
          <Link
            href="/services/house-cleaning-service"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            <Home className="w-4 h-4 text-emerald-600" />
            Complete House Deep Cleaning
          </Link>
          <Link
            href="/#gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            Real On-Site Work Showcase
          </Link>
          <Link
            href="/#quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800"
          >
            Instant ₹60 Estimate Calculator
          </Link>

          {/* Social Links on Mobile */}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2 text-xs">
            <a
              href="tel:+916362970578"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 text-white font-bold"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call +91 6362970578 / +91 9369024820</span>
            </a>
            <a
              href="mailto:shinepolishenterprises@gmail.com"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold"
            >
              <Mail className="w-4 h-4 text-emerald-600" />
              <span>shinepolishenterprises@gmail.com</span>
            </a>
            <a
              href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-pink-50 text-pink-800 font-bold border border-pink-200"
            >
              <span>Follow @shinepolishenterprises on Instagram</span>
            </a>
            <a
              href="https://share.google/JsvAflZCEwBoBI2r0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 text-amber-900 font-bold border border-amber-200"
            >
              <span>View Shine &amp; Polish Enterprises on Google</span>
            </a>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="w-full py-2.5 px-4 bg-emerald-700 text-white font-semibold rounded-lg text-center"
            >
              View Cart ({itemCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
