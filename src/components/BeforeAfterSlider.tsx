"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, SlidersHorizontal, CheckCircle2 } from "lucide-react";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Visual Transformation
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            See the Liquid Mirror Reflection Difference
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Drag the slider to compare dull, scratched stone with our 7-stage Italian diamond crystallization polish.
          </p>
        </div>

        {/* Interactive Comparison Container */}
        <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl select-none">
          <div className="relative h-80 sm:h-[480px] w-full">
            {/* AFTER Image (Background) */}
            <div className="absolute inset-0">
              <Image
                src="/images/marble-floor-reflection.jpg"
                alt="After Diamond Crystallization Polish"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-emerald-800/90 backdrop-blur-md text-white font-extrabold text-xs shadow-md">
                AFTER: 100% Mirror Crystallization
              </div>
            </div>

            {/* BEFORE Image (Clipped Left Side) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative h-full w-[896px] max-w-4xl">
                <Image
                  src="/images/marble-crystallization.jpg"
                  alt="Before Polish - Raw Honed Stage"
                  fill
                  className="object-cover grayscale contrast-75 brightness-90"
                />
                <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-slate-200 font-extrabold text-xs shadow-md">
                  BEFORE: Dull &amp; Scratched
                </div>
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-2xl z-20 flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white shadow-xl flex items-center justify-center border-2 border-white">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Invisible Range Input for Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              aria-label="Before and after transformation slider"
            />
          </div>

          {/* Highlights Footer */}
          <div className="p-5 bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Real gloss meter increase from 22 GU (dull) to 96 GU (mirror glass)</span>
            </div>
            <span className="text-slate-400">
              Drag left or right to reveal the full reflection
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
