import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import RealWorkGallery from "@/components/RealWorkGallery";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ProductGrid from "@/components/ProductGrid";
import ProcessSection from "@/components/ProcessSection";
import InstantQuoteSection from "@/components/InstantQuoteSection";
import CartDrawer from "@/components/CartDrawer";
import FloatingContact from "@/components/FloatingContact";
import { db } from "@/db";
import { services } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { desc } from "drizzle-orm";
import { Star, HelpCircle, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Ensure database is seeded with services and updated ₹60/sq.ft rates
  let allServices: any[] = [];
  try {
    await seedDatabase();
    allServices = await db.select().from(services).orderBy(desc(services.isFeatured));
  } catch (err) {
    console.error("Database query fallback in HomePage:", err);
  }

  // FAQ list
  const faqs = [
    {
      q: "What is your Marble Polishing rate?",
      a: "Our flat transparent rate is ₹60 per square feet (60 Rs / sq. ft). This comprehensive rate includes all 7-stage Italian diamond grinding, lippage leveling, authentic Surie Polex polishing chemical bonding, and hydrophobic sealer coating with zero hidden material charges.",
    },
    {
      q: "Will marble diamond polishing create dust in my furnished home?",
      a: "No. At Shine & Polish Enterprises, we utilize an advanced wet diamond slurry process coupled with immediate industrial hydro-vacuum extraction. Zero dry dust is released into your air, and all skirting and walls are masked with waterproof protective film.",
    },
    {
      q: "How long does the mirror polishing shine last?",
      a: "Unlike superficial floor waxes that wear away in weeks, our Italian polishing compounds chemically bond with the calcium in your stone, hardening it and delivering a brilliant liquid mirror gloss that typically lasts 18 to a period with regular pH-neutral mopping.",
    },
    {
      q: "How long does the sofa need to dry after rotary foam cleaning?",
      a: "Our dual-action injection-extraction equipment pulls out over 90% of moisture immediately along with the dissolved dirt. Your sofa will be completely dry and ready for comfortable use within 2 to 3 hours.",
    },
    {
      q: "What is included in the Complete House Deep Cleaning service?",
      a: "Our cleaning team performs exhaustive cleaning: kitchen chimney/stove degreasing, internal & external cabinet wiping, bathroom descaling & tile grout scrubbing, balcony railing washing, window glass cleaning, door & switchboard sanitization, and machine floor buffing.",
    },
    {
      q: "Do I need to pay upfront before the technicians arrive?",
      a: "No upfront payment is required! You can select 'Pay on Completion' at checkout. You only pay after our lead specialist conducts a final shine inspection and you are satisfied with the results.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Navbar />
      <CartDrawer />
      <FloatingContact />

      <main className="flex-1">
        {/* 1. Hero Banner */}
        <HeroSection />

        {/* 2. Real On-Site Work Showcase (Featuring User's Photos & Instagram link) */}
        <RealWorkGallery />

        {/* 3. Visual Before/After Liquid Reflection Slider */}
        <BeforeAfterSlider />

        {/* 4. Complete Service Catalog & Product Grid */}
        <ProductGrid initialServices={allServices as any} />

        {/* 5. Our 5-Stage Polishing Engineering Process */}
        <ProcessSection />

        {/* 6. Live Cost Estimator & Quote Calculator (at ₹60 / sq. ft) */}
        <InstantQuoteSection />

        {/* 7. Client Testimonials & Google Business Review Link */}
        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
            {/* Testimonials Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-emerald-800" />
                Google Verified Ratings (4.9 ★)
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Rated 4.9/5 on Google (13 reviews)
              </h2>
              <p className="text-slate-600 text-sm">
                Marble polishing, sofa cleaning and house cleaning in Delhi NCR (Delhi, Gurugram, Noida and Ghaziabad).
              </p>
              <div className="pt-2">
                <a
                  href="https://share.google/JsvAflZCEwBoBI2r0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs hover:bg-amber-100 transition shadow-2xs"
                >
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>See &amp; Write Reviews on Google: Shine &amp; polish Enterprises</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

        {/* Google Reviews */}
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4 shadow-xs text-center">
          <div className="flex justify-center text-amber-400">{[...Array(5)].map((_, i) => (<Star key={i} className="w-6 h-6 fill-amber-400" />))}</div>
          <p className="text-2xl font-extrabold text-slate-900">4.9/5 on Google (13 reviews)</p>
          <p className="text-sm text-slate-600">Read our customer reviews on Google, or share your experience after your service.</p>
          <a href="https://share.google/JsvAflZCEwBoBI2r0" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 transition"><span>Read Reviews on Google</span><ArrowRight className="w-4 h-4" /></a>
        </div>
            {/* FAQ Accordions */}
            <div className="max-w-3xl mx-auto pt-8 space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Everything you need to know about our ₹60/sq.ft rate, techniques, and service.
                </p>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                  >
                    <div className="flex items-start gap-2.5 font-bold text-slate-900 text-sm">
                      <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{faq.q}</span>
                    </div>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div className="text-center mb-8"><h2 className="text-2xl sm:text-3xl font-black text-slate-900">Rate Card &amp; Our Process</h2><p className="text-sm text-slate-500 mt-2">Marble polish at ₹60/sq.ft — call +91 6362970578 / +91 9369024820</p></div><div className="grid md:grid-cols-2 gap-6"><img src="/images/rate-card-final7.jpg" alt="Shine and Polish Enterprises rate card" className="w-full h-auto rounded-3xl border border-slate-200 shadow-sm" loading="lazy" /><img src="/images/process-poster.jpg" alt="Shine and Polish Enterprises marble polishing process" className="w-full h-auto rounded-3xl border border-slate-200 shadow-sm" loading="lazy" /></div></section></main>

      <Footer />
    </div>
  );
}
