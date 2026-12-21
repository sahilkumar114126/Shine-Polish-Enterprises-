"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Star, Clock, CheckCircle2, ArrowRight, ShoppingBag, Sparkles } from "lucide-react";

export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  basePrice: number;
  discountedPrice?: number | null;
  pricingUnit: string;
  durationEstimate: string;
  rating: string;
  reviewCount: number;
  imageUrl: string;
  galleryUrls: string[];
  features: string[];
  options: Array<{
    id: string;
    name: string;
    type: "select" | "radio" | "checkbox";
    choices: Array<{ label: string; priceDelta: number; isDefault?: boolean }>;
  }>;
  equipmentUsed: string[];
  badge?: string | null;
  isFeatured?: boolean;
}

export default function ServiceCard({ service }: { service: ServiceItem }) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Build default options
    const defaultOptions: Record<string, { label: string; priceDelta: number }> = {};
    service.options?.forEach((opt) => {
      const defaultChoice = opt.choices.find((c) => c.isDefault) || opt.choices[0];
      if (defaultChoice) {
        defaultOptions[opt.id] = {
          label: defaultChoice.label,
          priceDelta: defaultChoice.priceDelta,
        };
      }
    });

    const priceDeltaTotal = Object.values(defaultOptions).reduce(
      (sum, o) => sum + o.priceDelta,
      0
    );

    addItem({
      serviceId: service.id,
      serviceSlug: service.slug,
      serviceName: service.name,
      imageUrl: service.imageUrl,
      pricingUnit: service.pricingUnit,
      selectedOptions: defaultOptions,
      unitPrice: service.basePrice + priceDeltaTotal,
      quantity: 1,
    });
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image Banner */}
      <Link
        href={`/services/${service.slug}`}
        className="relative h-56 w-full overflow-hidden bg-slate-100 block"
      >
        <Image
          src={service.imageUrl}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {service.badge ? (
            <span className="px-2.5 py-1 rounded-full bg-emerald-800/90 backdrop-blur-md text-white font-bold text-[11px] shadow-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-300" />
              {service.badge}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-slate-200 font-semibold text-[11px]">
              Professional Service
            </span>
          )}

          <span className="px-2.5 py-1 rounded-full bg-white/95 text-slate-900 font-extrabold text-xs shadow-xs flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {service.rating}
            <span className="text-slate-400 font-normal">({service.reviewCount})</span>
          </span>
        </div>

        {/* Bottom overlay info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md text-slate-200">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            {service.durationEstimate}
          </span>
          <span className="bg-emerald-600/90 backdrop-blur-xs px-2 py-0.5 rounded-md font-semibold text-white">
            Free Inspection
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
            {service.category.replace(/-/g, " ")}
          </div>
          <Link
            href={`/services/${service.slug}`}
            className="block text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition leading-snug line-clamp-2"
          >
            {service.name}
          </Link>
          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {service.shortDescription}
          </p>

          {/* Key Features */}
          <ul className="mt-3.5 space-y-1.5 text-xs text-slate-700">
            {service.features?.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Price & Action */}
        <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] text-slate-500 block">
                {service.slug === "marble-polishing-service" ? "Flat Rate:" : "Starting from:"}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-slate-900">₹{service.basePrice}</span>
                {service.discountedPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{service.discountedPrice}
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-500 block">Unit Rate:</span>
              <span className="text-xs font-semibold text-slate-700">{service.pricingUnit}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              href={`/services/${service.slug}`}
              className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-800 text-slate-800 hover:bg-slate-50 font-semibold text-xs flex items-center justify-center gap-1.5 transition text-center"
            >
              <span>Customize</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleQuickAdd}
              className="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-700/20 transition"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Quick Book</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
