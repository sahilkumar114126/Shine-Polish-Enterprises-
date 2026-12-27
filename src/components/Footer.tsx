import React from "react";
import Link from "next/link";
import { Sparkles, Shield, Clock, Phone, Mail, Award, CheckCircle, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Trust Badges Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800/80">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-emerald-950/70 text-emerald-400 border border-emerald-800/50">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">₹60 / Sq. Ft Flat Rate</h4>
              <p className="text-xs text-slate-400 mt-1">
                Honest, transparent pricing for Italian &amp; natural marble diamond crystallization.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-emerald-950/70 text-emerald-400 border border-emerald-800/50">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Fully Insured &amp; Vetted</h4>
              <p className="text-xs text-slate-400 mt-1">
                Background-checked, uniformed technicians with 8+ years stone and upholstery expertise.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-emerald-950/70 text-emerald-400 border border-emerald-800/50">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Zero-Dust Slurry Tech</h4>
              <p className="text-xs text-slate-400 mt-1">
                Wet diamond slurry extraction keeps your living space, walls, and furniture dust-free.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-emerald-950/70 text-emerald-400 border border-emerald-800/50">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Pay After Inspection</h4>
              <p className="text-xs text-slate-400 mt-1">
                Pay only on completion once you are 100% satisfied with the liquid mirror reflection.
              </p>
            </div>
          </div>
        </div>

        {/* Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-slate-800/80">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-teal-500 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block">
                  Shine &amp; Polish
                </span>
                <span className="text-[10px] tracking-widest uppercase font-bold text-emerald-400 block">
                  Enterprises
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Shine &amp; Polish Enterprises is your premier destination for high-gloss Italian marble restoration at ₹60/sq.ft, rotary upholstery sofa deep foam cleaning, and complete home deep cleaning. Real on-site craftsmanship, industrial-grade equipment, and uncompromised results.
            </p>

            {/* Social & Verification Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
              {/* Google Business Page Link */}
              <a
                href="https://share.google/JsvAflZCEwBoBI2r0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-400 font-semibold hover:border-amber-400 transition flex items-center gap-1.5"
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>Google Business Page (4.9 ★)</span>
              </a>

              {/* Instagram Page Link */}
              <a
                href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-pink-400 font-semibold hover:border-pink-400 transition flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>@shinepolishenterprises</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-4">Core Services</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link
                  href="/services/marble-polishing-service"
                  className="hover:text-emerald-400 transition"
                >
                  Marble Polish (₹60 / sq. ft)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/sofa-cleaning-service"
                  className="hover:text-emerald-400 transition"
                >
                  Sofa Rotary Foam Spa (₹1,499)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/house-cleaning-service"
                  className="hover:text-emerald-400 transition"
                >
                  House Deep Cleaning (₹4,499)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/granite-terrazzo-crystallization"
                  className="hover:text-emerald-400 transition"
                >
                  Granite Crystallization (₹60/sq.ft)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/marble-countertop-vanity-polishing"
                  className="hover:text-emerald-400 transition"
                >
                  Countertop &amp; Vanity Restoration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/luxury-residence-all-in-one-combo"
                  className="hover:text-emerald-400 transition"
                >
                  Supreme Full-Home Combo Package
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-4">Quick Links</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/#services" className="hover:text-emerald-400 transition">
                  Shop All Packages
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-emerald-400 transition">
                  Real On-Site Work Photos
                </Link>
              </li>
              <li>
                <Link href="/#quote" className="hover:text-emerald-400 transition">
                  ₹60 / Sq.Ft Calculator
                </Link>
              </li>
              <li>
                <a
                  href="https://share.google/JsvAflZCEwBoBI2r0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition flex items-center gap-1"
                >
                  <span>Google Business Review</span>
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition"
                >
                  Instagram Portfolio
                </a>
              </li>
              <li>
                <Link href="/cart" className="hover:text-emerald-400 transition">
                  View Booking Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-4">Contact Shine &amp; Polish</h5>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Direct Phone / WhatsApp:</span>
                  <a href="tel:+916362970578" className="hover:text-emerald-300 font-bold text-white">
                    +91 6362970578 / +91 9369024820
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Official Email:</span>
                  <a href="mailto:shinepolishenterprises@gmail.com" className="hover:text-emerald-300 text-slate-200">
                    shinepolishenterprises@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Service Timing:</span>
                  <span>Monday - Sunday: 8:00 AM - 8:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Shine &amp; Polish Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://share.google/JsvAflZCEwBoBI2r0"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300"
            >
              Google Business Profile
            </a>
            <a
              href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300"
            >
              Instagram Page
            </a>
            <span className="hover:text-slate-400 cursor-pointer">Quality Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
