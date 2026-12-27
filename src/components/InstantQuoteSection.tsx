"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2, Phone, ArrowRight, ShieldCheck } from "lucide-react";

export default function InstantQuoteSection() {
  const [serviceType, setServiceType] = useState<string>("marble");
  const [customSqFt, setCustomSqFt] = useState<number>(400);
  const [sizeOption, setSizeOption] = useState<string>("medium");
  const [finishOption, setFinishOption] = useState<string>("mirror");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live calculation logic in Indian Rupees
  const calculateEstimate = () => {
    let base = 0;
    if (serviceType === "marble") {
      // Direct ₹60 per square feet calculation
      const sqft = Math.max(50, Number(customSqFt) || 400);
      base = sqft * 60;
      if (finishOption === "satin") base += Math.round(sqft * 5);
      if (finishOption === "antique") base += Math.round(sqft * 10);
    } else if (serviceType === "sofa") {
      if (sizeOption === "small") base = 1499; // 3-seater
      else if (sizeOption === "medium") base = 2199; // 5-seater
      else if (sizeOption === "large") base = 2699; // 7-seater sectional
      else base = 3299; // large U-shape
    } else if (serviceType === "house") {
      if (sizeOption === "small") base = 4499; // 1 BHK
      else if (sizeOption === "medium") base = 5499; // 2 BHK
      else if (sizeOption === "large") base = 6499; // 3 BHK
      else base = 7999; // 4 BHK / Villa
    } else {
      // combo
      base = 14999;
      if (sizeOption === "large" || sizeOption === "villa") base = 18999;
    }
    return base;
  };

  const estimatedPrice = calculateEstimate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSubmitting(true);
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          serviceInterest: `${serviceType.toUpperCase()} - ${
            serviceType === "marble" ? `${customSqFt} sq.ft @ ₹60/sq.ft` : sizeOption
          } (${finishOption})`,
          estimatedArea: serviceType === "marble" ? `${customSqFt} sq.ft` : sizeOption,
          message: `Estimated Quote shown: ₹${estimatedPrice.toLocaleString("en-IN")}. Customer requested direct callback from Shine & Polish Enterprises.`,
        }),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quote" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Transparent ₹60 / Sq. Ft Rate
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Instant Marble Polish &amp; Cleaning Cost Calculator
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              No guesswork or inflated quotes. For marble polishing, we charge a crystal-clear rate of <strong className="text-emerald-700 font-extrabold">₹60 per square feet</strong>. Enter your square footage below for an exact estimate.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-xs text-slate-700">
                  <strong className="text-slate-900">Guaranteed Flat Rate:</strong> ₹60 / sq. ft with 7-stage Italian diamond honing, crystallization &amp; nano-seal included.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-xs text-slate-700">
                  <strong className="text-slate-900">Pay On Completion:</strong> You only pay after the job is finished and signed off by you with a gloss meter check.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-xs text-slate-700">
                  <strong className="text-slate-900">Zero-Dust Slurry Extraction:</strong> Advanced wet slurry equipment keeps your walls, AC vents, and furniture completely clean.
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <a
                href="tel:+916362970578"
                className="flex items-center gap-2 text-emerald-800 hover:text-emerald-900 font-extrabold"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call Directly: +91 6362970578 / +91 9369024820</span>
              </a>
              <div className="flex items-center gap-2 text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Mirror Reflection Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
            <h3 className="font-extrabold text-slate-900 text-xl mb-4">
              Live Rate Estimator
            </h3>

            {/* Service Type Selector */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  1. Which service do you need?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "marble", label: "Marble Polish (₹60/sq.ft)" },
                    { id: "sofa", label: "Sofa Cleaning" },
                    { id: "house", label: "House Deep Clean" },
                    { id: "combo", label: "Supreme Combo" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setServiceType(s.id)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                        serviceType === s.id
                          ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Area / Size Selector */}
              {serviceType === "marble" ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      2. Floor Area (Rate: ₹60 per square feet)
                    </label>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {customSqFt} sq. ft = ₹{(customSqFt * 60).toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Preset Square Feet Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-2.5">
                    {[200, 400, 600, 800, 1200].map((sq) => (
                      <button
                        key={sq}
                        type="button"
                        onClick={() => setCustomSqFt(sq)}
                        className={`p-2 rounded-xl text-xs font-bold border transition text-center ${
                          customSqFt === sq
                            ? "bg-emerald-700 text-white border-emerald-700"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        {sq} sq. ft
                      </button>
                    ))}
                  </div>

                  {/* Custom Square Feet Slider & Input */}
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <input
                      type="range"
                      min={100}
                      max={3000}
                      step={50}
                      value={customSqFt}
                      onChange={(e) => setCustomSqFt(Number(e.target.value))}
                      className="flex-1 accent-emerald-700"
                    />
                    <div className="flex items-center gap-1 shrink-0">
                      <input
                        type="number"
                        min={50}
                        max={10000}
                        value={customSqFt}
                        onChange={(e) => setCustomSqFt(Number(e.target.value))}
                        className="w-20 px-2 py-1 text-xs font-bold rounded-lg border border-slate-300 bg-white text-center"
                      />
                      <span className="text-xs text-slate-500 font-medium">sq.ft</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    2. Size / Layout Specifications
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {serviceType === "sofa" && [
                      { id: "small", label: "3-Seater", sub: "Standard Couch (₹1,499)" },
                      { id: "medium", label: "5-Seater", sub: "3+1+1 Set (₹2,199)" },
                      { id: "large", label: "7-Seater", sub: "L-Sectional (₹2,699)" },
                      { id: "villa", label: "9-Seater+", sub: "U-Sectional (₹3,299)" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSizeOption(opt.id)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                          sizeOption === opt.id
                            ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="block text-[10px] font-normal opacity-80">{opt.sub}</span>
                      </button>
                    ))}

                    {serviceType === "house" && [
                      { id: "small", label: "1 BHK", sub: "Up to 650 sq.ft (₹4,499)" },
                      { id: "medium", label: "2 BHK", sub: "650-1100 sq.ft (₹5,499)" },
                      { id: "large", label: "3 BHK", sub: "1100-1700 sq.ft (₹6,499)" },
                      { id: "villa", label: "4 BHK / Villa", sub: "1700+ sq.ft (₹7,999)" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSizeOption(opt.id)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                          sizeOption === opt.id
                            ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="block text-[10px] font-normal opacity-80">{opt.sub}</span>
                      </button>
                    ))}

                    {serviceType === "combo" && [
                      { id: "small", label: "2 BHK Flat", sub: "Full Combo (₹14,999)" },
                      { id: "medium", label: "3 BHK Flat", sub: "Full Combo (₹14,999)" },
                      { id: "large", label: "4 BHK Duplex", sub: "Expanded (₹18,999)" },
                      { id: "villa", label: "Luxury Villa", sub: "Estate (₹24,999)" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSizeOption(opt.id)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition text-center ${
                          sizeOption === opt.id
                            ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="block text-[10px] font-normal opacity-80">{opt.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Calculated Price Display in INR */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                <div>
                  <span className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider block">
                    Estimated All-Inclusive Cost
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black text-white">
                      ₹{estimatedPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-slate-400">
                      {serviceType === "marble" ? `(@ ₹60 / sq. ft)` : "(All materials & tax included)"}
                    </span>
                  </div>
                </div>

                <a
                  href={`/services/${
                    serviceType === "marble"
                      ? "marble-polishing-service"
                      : serviceType === "sofa"
                      ? "sofa-cleaning-service"
                      : serviceType === "house"
                      ? "house-cleaning-service"
                      : "luxury-residence-all-in-one-combo"
                  }`}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md transition shrink-0"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Direct Callback Form */}
              <div className="pt-4 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-800 block mb-2">
                  Want our technician to call you on your phone?
                </span>

                {isSubmitted ? (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Thank you! Our specialist will call you at {phone} within 15 minutes.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-hidden focus:border-emerald-600 flex-1"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number (+91...)"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-hidden focus:border-emerald-600 flex-1"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition shrink-0 disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Request Fast Call"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
