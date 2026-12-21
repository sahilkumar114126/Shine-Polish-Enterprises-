"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, Shield, Eye } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  serviceCategory: string;
  serviceSlug: string;
  image: string;
  tag: string;
  description: string;
  equipment: string;
  result: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "marble-polishing-action",
    title: "Heavy-Duty Rotary Buffer in Action on Italian Marble",
    serviceCategory: "Marble Diamond Polishing",
    serviceSlug: "marble-polishing-service",
    image: "/images/marble-polishing-action.jpg",
    tag: "Real On-Site Job • Penthouse Balcony Suite",
    description:
      "Our specialist technician operating a 3HP heavy single-disc industrial floor machine with diamond abrasive pads. Notice the wet, crisp reflection forming on the beige Italian marble floor even while polishing.",
    equipment: "Klindex Single Disc Buffer + Italian Crystallization Paste",
    result: "Scratches eliminated • 95+ Gloss Meter Reading",
  },
  {
    id: "marble-mirror-reflection",
    title: "Pristine Mirror Reflection on Restored Marble Floor",
    serviceCategory: "Marble Crystallization",
    serviceSlug: "marble-polishing-service",
    image: "/images/marble-floor-reflection.jpg",
    tag: "Final Handover • Luxury Apartment",
    description:
      "Finished result showing a breathtaking, flawless liquid mirror reflection of the floor-to-ceiling glass balcony doors and 3D wave wall art. The marble surface is hardened and sealed against liquid stains.",
    equipment: "Fluorosilicate Thermo-Chemical Crystallization + Nano Seal",
    result: "Crystal mirror reflection • Stain repellent for 24 months",
  },
  {
    id: "house-cleaning-crew",
    title: "Uniformed 3-Person Deep House Cleaning Crew",
    serviceCategory: "Complete House Deep Cleaning",
    serviceSlug: "house-cleaning-service",
    image: "/images/house-cleaning-team.jpg",
    tag: "Real On-Site Crew • Full Residence Deep Clean",
    description:
      "Our uniformed crew in dark green work overalls and yellow protective gloves deep cleaning a modern open-concept home. Kitchen island quartz wiped, hardwood floors mopped, fireplace mantel detailed.",
    equipment: "HEPA Vacuums + Steam Degreaser + Color-Coded Microfiber",
    result: "100% dust & grease free • Hospital-grade sanitized",
  },
  {
    id: "sofa-foaming-extraction",
    title: "Handheld Rotary Foam Scrub & Deep Water Extraction",
    serviceCategory: "Sofa Spa & Upholstery Cleaning",
    serviceSlug: "sofa-cleaning-service",
    image: "/images/sofa-cleaning-action.jpg",
    tag: "Real On-Site Job • Grey Tufted Velvet Chesterfield",
    description:
      "Upholstery specialist applying high-speed rotary orbital foam agitation with active enzymatic shampoo, alongside transparent wet suction wand pulling embedded grime and dark soil into the extraction tank.",
    equipment: "Motorized Orbital Foam Scrubber + Twin-Motor Wet Vacuum",
    result: "Deep allergens & coffee stains extracted • Dry in 2 hours",
  },
];

export default function RealWorkGallery() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filtered =
    activeTab === "all"
      ? galleryItems
      : galleryItems.filter((item) =>
          item.serviceCategory.toLowerCase().includes(activeTab.toLowerCase())
        );

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Glow decorative effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Authentic On-Site Work Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            See Real Results from Our Master Technicians
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            No stock illusions. These are actual high-resolution photographs from our daily on-site marble restoration, rotary sofa foaming, and residential deep cleaning projects.
          </p>

          {/* Filter Pills & Social Verification */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "all", label: "All On-Site Photos" },
              { id: "marble", label: "Marble Polish (₹50/sq.ft)" },
              { id: "sofa", label: "Sofa Foam Spa" },
              { id: "house", label: "House Deep Cleaning" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-emerald-600 text-white shadow-md"
                    : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3 text-xs">
            <a
              href="https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-950/80 text-pink-300 border border-pink-800/80 hover:bg-pink-900 transition font-semibold"
            >
              <span>Follow @shinepolishenterprises on Instagram</span>
              <ArrowRight className="w-3 h-3" />
            </a>
            <a
              href="https://share.google/JsvAflZCEwBoBI2r0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/80 hover:bg-amber-900 transition font-semibold"
            >
              <span>View Google Business Page &amp; Photos</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800/80 rounded-2xl border border-slate-700 overflow-hidden shadow-xl hover:border-emerald-500/60 transition flex flex-col group"
            >
              {/* Photo View */}
              <div
                className="relative h-72 sm:h-80 w-full overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                {/* Location badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-emerald-400 text-xs font-semibold border border-emerald-900/60 shadow-xs">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold block">
                      {item.serviceCategory}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                      {item.title}
                    </h3>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(item);
                    }}
                    className="p-2.5 rounded-xl bg-white/20 backdrop-blur-md text-white hover:bg-emerald-600 transition"
                    aria-label="Expand photo"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Photo Description & Tech details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs border-t border-slate-700/80">
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Equipment &amp; Chemistry:</span>
                    <span className="text-slate-200 font-medium block mt-0.5">{item.equipment}</span>
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Verified Outcome:</span>
                    <span className="text-emerald-400 font-medium block mt-0.5">{item.result}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Verified On-Site Work
                  </span>

                  <Link
                    href={`/services/${item.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[65vh] w-full bg-black">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6 bg-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {selectedImage.serviceCategory}
                  </span>
                  <h4 className="text-lg font-bold text-white">{selectedImage.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-xl">{selectedImage.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/services/${selectedImage.serviceSlug}`}
                    onClick={() => setSelectedImage(null)}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 transition"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
