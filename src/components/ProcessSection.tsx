import React from "react";
import { SearchCheck, Shield, Disc3, Sparkles, Award } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      icon: SearchCheck,
      title: "Inspection & Gloss Audit",
      desc: "We analyze stone porosity, measure initial gloss meter levels (usually 20-35 GU), and identify deep scratches or etch marks.",
    },
    {
      num: "02",
      icon: Shield,
      title: "Waterproof Room Masking",
      desc: "Walls, custom cabinetry, skirting, and wooden furniture are sealed with protective heavy-gauge film to prevent any moisture contact.",
    },
    {
      num: "03",
      icon: Disc3,
      title: "7-Stage Diamond Honing",
      desc: "Industrial single-disc buffers run through progressive diamond grits (100 to 3000) leveling lippage and removing scratches.",
    },
    {
      num: "04",
      icon: Sparkles,
      title: "Italian Crystallization",
      desc: "High-grade Klindex fluorosilicate compounds chemically bond with stone calcium, creating a permanent, glass-like liquid reflection.",
    },
    {
      num: "05",
      icon: Award,
      title: "Nano-Sealing & Handover",
      desc: "Penetrating stain-repellent seal locks in the shine against wine, oil, and coffee. We verify final gloss (95+ GU) with you.",
    },
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Engineering Perfection
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Our 5-Stage Precision Polishing Method
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            We don&apos;t use temporary wax coatings that wash off in 2 weeks. Our chemical crystallization modifies the crystalline stone surface for enduring liquid glass beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-emerald-400 hover:bg-emerald-50/20 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-300 group-hover:text-emerald-600 transition">
                      {step.num}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white shadow-xs text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
