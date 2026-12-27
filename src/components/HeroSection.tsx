import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Star,
  ArrowRight,
  Layers,
  Armchair,
  Home,
  Award,
  Phone,
  CheckCircle2,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden py-16 lg:py-24">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 right-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge: Highlight Marble Polishing ₹60 per square feet */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-800 text-emerald-400 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
              <span>Special Rate: Marble Polishing at ₹60 / Sq. Ft</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Mirror-Shine Marble at ₹60/Sq.Ft, Pristine Sofas &amp; Spotless Homes
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Specialist diamond-grit marble restoration at <strong className="text-emerald-400 font-extrabold">₹60 per square feet</strong>, rotary upholstery foam extraction, and complete residential deep cleaning. Real on-site craftsmanship with a <strong className="text-white font-semibold">100% mirror reflection guarantee</strong>.
            </p>

            {/* Fast Value Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">
                  ₹60 / Sq.Ft Marble Polish
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <Armchair className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">
                  Rotary Foam &amp; Wet Extract
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <Home className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">
                  3-Person Deep Clean Crew
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <Link
                href="/#services"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/30 transition transform hover:-translate-y-0.5"
              >
                <span>Book Service Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+916362970578"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 font-extrabold text-sm border border-slate-700 flex items-center justify-center gap-2 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 6362970578 / +91 9369024820</span>
              </a>

              <a
                href="https://wa.me/916362970578?text=Hi%20Shine%20%26%20Polish%20Enterprises%2C%20I%20want%20to%20know%20more%20about%20your%20Marble%20Polish%20service%20at%20%E2%82%B950%2Fsq.ft."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 font-bold text-xs border border-emerald-700 flex items-center justify-center gap-1.5 transition"
              >
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Customer Rating & Google Link */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 border-t border-slate-800/80">
              <a
                href="https://share.google/JsvAflZCEwBoBI2r0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-amber-300 transition"
              >
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-extrabold text-white text-sm">4.9 / 5.0</span>
                <span className="underline">Google Business Reviews</span>
              </a>

              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero-Dust Slurry Extraction</span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Pay Only After Inspection</span>
              </div>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700/80 shadow-2xl bg-slate-800 group">
              <div className="relative h-[420px] w-full">
                <Image
                  src="/images/hero-banner.jpg"
                  alt="Shine & Polish Luxury Polished Interior"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                {/* Floating Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-emerald-400 font-bold text-xs border border-emerald-800/80 flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Rate: ₹60 / Sq. Ft</span>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                    100% Satisfaction
                  </div>
                </div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block">
                        Signature Master Service
                      </span>
                      <h3 className="font-extrabold text-white text-sm">
                        Italian Marble Diamond Crystallization
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-black text-lg">₹60</span>
                      <span className="text-[10px] text-slate-400 block">per sq. ft</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1 border-t border-slate-800">
                    <span className="flex items-center gap-1 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mirror Gloss Finish Guaranteed
                    </span>
                    <Link
                      href="/services/marble-polishing-service"
                      className="text-amber-400 hover:underline font-bold flex items-center gap-0.5"
                    >
                      Book &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative background badge */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-3.5 rounded-2xl shadow-xl items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs text-center leading-tight">
                ₹60<br/>sq.ft
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Special Rate Guaranteed</span>
                <span className="text-[11px] text-slate-400 block">No Hidden Travel Charges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
