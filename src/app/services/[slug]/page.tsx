"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ChevronRight,
  Calendar,
  AlertCircle,
  HelpCircle,
  User,
  Check,
} from "lucide-react";

export default function ServiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const slug = (params?.slug as string) || "marble-polishing-service";
  const { addItem } = useCart();

  const [service, setService] = useState<any>(null);
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [relatedServices, setRelatedServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Customization state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, { label: string; priceDelta: number }>
  >({});
  const [quantity, setQuantity] = useState(1);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("09:00 AM - 01:00 PM (Morning Slot)");

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const res = await fetch(`/api/services/${slug}`);
        if (!res.ok) throw new Error("Service not found");
        const data = await res.json();
        setService(data.service);
        setReviewsList(data.reviews || []);
        setRelatedServices(data.relatedServices || []);

        // Initialize default options
        const defaults: Record<string, { label: string; priceDelta: number }> = {};
        data.service?.options?.forEach((opt: any) => {
          const defChoice = opt.choices.find((c: any) => c.isDefault) || opt.choices[0];
          if (defChoice) {
            defaults[opt.id] = {
              label: defChoice.label,
              priceDelta: defChoice.priceDelta,
            };
          }
        });
        setSelectedOptions(defaults);

        // Default date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setScheduledDate(tomorrow.toISOString().split("T")[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin" />
            <p className="text-xs font-semibold text-slate-500">Loading service details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Service Not Found</h2>
          <p className="text-slate-500 text-sm">The service you are looking for does not exist.</p>
          <Link
            href="/#services"
            className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm inline-block"
          >
            Back to Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Calculate dynamic unit price based on options
  const optionsDelta = Object.values(selectedOptions).reduce(
    (sum, opt) => sum + (opt.priceDelta || 0),
    0
  );
  const calculatedUnitPrice = service.basePrice + optionsDelta;
  const calculatedTotal = calculatedUnitPrice * quantity;

  const galleryImages =
    service.galleryUrls && service.galleryUrls.length > 0
      ? service.galleryUrls
      : [service.imageUrl];

  const handleOptionChange = (
    optionId: string,
    choiceLabel: string,
    priceDelta: number
  ) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionId]: { label: choiceLabel, priceDelta },
    }));
  };

  const handleAddToCart = (redirectAfter = false) => {
    addItem({
      serviceId: service.id,
      serviceSlug: service.slug,
      serviceName: service.name,
      imageUrl: service.imageUrl,
      pricingUnit: service.pricingUnit,
      selectedOptions,
      unitPrice: calculatedUnitPrice,
      quantity,
      scheduledDate,
      scheduledTime,
    });

    if (redirectAfter) {
      router.push("/checkout");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewTitle || !reviewComment) return;

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug: slug,
          customerName: reviewName,
          customerCity: "Verified Client",
          rating: reviewRating,
          title: reviewTitle,
          comment: reviewComment,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReviewsList([data.review, ...reviewsList]);
        setReviewSubmitted(true);
        setShowReviewForm(false);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <CartDrawer />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 text-xs py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-slate-500">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/#services" className="hover:text-emerald-700">
            Services
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-semibold truncate">{service.name}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex-1 w-full space-y-12">
        {/* Main 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Gallery & Visuals */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Active Image View */}
            <div className="relative h-80 sm:h-[460px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-md">
              <Image
                src={galleryImages[activeImageIndex] || service.imageUrl}
                alt={service.name}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-emerald-400 font-bold text-xs border border-emerald-800/80 shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  {service.badge || "Signature Service"}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Duration: {service.durationEstimate}
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-700/90 backdrop-blur-md font-bold">
                  Verified Real On-Site Photo
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {galleryImages.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                      activeImageIndex === idx
                        ? "border-emerald-600 shadow-md scale-95"
                        : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt={`Gallery view ${idx}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Key Features Highlights Box */}
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base">
                What&apos;s Included In This Service
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                {service.features?.map((feat: string, i: number) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Customization, Scheduling & Booking Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 sticky top-28">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-emerald-700">
                  {service.category.replace(/-/g, " ")}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 leading-tight">
                  {service.name}
                </h1>

                {/* Star rating */}
                <div className="flex items-center gap-2 mt-2.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900 text-sm">{service.rating}</span>
                  <span className="text-xs text-slate-400">
                    ({service.reviewCount} customer reviews)
                  </span>
                </div>
              </div>

              {/* Dynamic Live Price Display */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    Total Estimated Package Price:
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-black text-slate-900">
                      ₹{calculatedTotal}
                    </span>
                    {service.discountedPrice && (
                      <span className="text-sm text-slate-400 line-through">
                        ₹{service.discountedPrice * quantity}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
                    {service.pricingUnit}
                  </span>
                </div>
              </div>

              {/* Options & Choices */}
              <div className="space-y-4">
                {service.options?.map((opt: any) => (
                  <div key={opt.id}>
                    <label className="text-xs font-bold text-slate-800 block mb-1.5">
                      {opt.name}
                    </label>

                    <div className="grid grid-cols-1 gap-1.5">
                      {opt.choices.map((choice: any, idx: number) => {
                        const isSelected =
                          selectedOptions[opt.id]?.label === choice.label;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              handleOptionChange(opt.id, choice.label, choice.priceDelta)
                            }
                            className={`p-3 rounded-xl text-left text-xs font-medium border flex items-center justify-between transition ${
                              isSelected
                                ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold ring-1 ring-emerald-600"
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <span>{choice.label}</span>
                            <span className="text-xs font-bold text-slate-900">
                              {choice.priceDelta > 0
                                ? `+₹${choice.priceDelta}`
                                : "Included"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Scheduling: Date & Time Slot */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                      Preferred Service Appointment Date
                    </label>
                    <input
                      type="date"
                      value={scheduledDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:outline-hidden focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-700" />
                      Preferred Arrival Time Slot
                    </label>
                    <select
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:outline-hidden focus:border-emerald-600"
                    >
                      <option value="08:00 AM - 12:00 PM (Early Morning)">
                        08:00 AM - 12:00 PM (Early Morning)
                      </option>
                      <option value="09:00 AM - 01:00 PM (Morning Slot)">
                        09:00 AM - 01:00 PM (Morning Slot)
                      </option>
                      <option value="01:00 PM - 05:00 PM (Afternoon Slot)">
                        01:00 PM - 05:00 PM (Afternoon Slot)
                      </option>
                      <option value="04:00 PM - 08:00 PM (Evening Slot)">
                        04:00 PM - 08:00 PM (Evening Slot)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-bold text-slate-700">Quantity / Units:</span>
                  <div className="flex items-center gap-3 border border-slate-200 rounded-xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-sm"
                    >
                      -
                    </button>
                    <span className="font-extrabold text-sm text-slate-900 w-6 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => handleAddToCart(false)}
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-700/20 transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Booking Cart (₹{calculatedTotal})</span>
                </button>

                <button
                  onClick={() => handleAddToCart(true)}
                  className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
                >
                  <span>Book Now &amp; Go to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Guarantee Pill */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800">Zero Risk Booking:</strong> You pay nothing online today unless you choose to. Pay after technician inspection and your complete satisfaction.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Procedure Breakdown */}
        {service.processSteps && service.processSteps.length > 0 && (
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700">
                Step-By-Step Methodology
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                How Our Technicians Execute This Service
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.processSteps.map((step: any) => (
                <div
                  key={step.step}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">
                    {step.step}
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Equipment & Chemistry Spec Box */}
        {service.equipmentUsed && service.equipmentUsed.length > 0 && (
          <div className="p-8 bg-slate-900 text-white rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Professional Equipment &amp; Chemistry</span>
            </div>
            <h3 className="text-xl font-bold">Industrial Grade Gear Used On-Site</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {service.equipmentUsed.map((equip: string, i: number) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-2.5"
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>{equip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700">
                Verified Feedback
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Customer Reviews</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Average {service.rating} out of 5.0 stars based on verified on-site service handovers.
              </p>
            </div>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
            >
              {showReviewForm ? "Cancel Review" : "Write a Review"}
            </button>
          </div>

          {/* Add review form */}
          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <h4 className="font-bold text-slate-900 text-sm">Share Your Experience</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Star Rating (1 - 5)
                  </label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-bold"
                  >
                    <option value={5}>5 Stars - Mirror Shine / Exceptional</option>
                    <option value={4}>4 Stars - Very Good</option>
                    <option value={3}>3 Stars - Average</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Flawless mirror reflection, technician was courteous!"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Detailed Comments
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Describe your service results, technician punctuality, etc."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition"
              >
                Submit Review
              </button>
            </form>
          )}

          {reviewSubmitted && (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Thank you for submitting your review! It has been added below.
            </div>
          )}

          {/* Reviews list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviewsList.map((rev: any, idx: number) => (
              <div
                key={rev.id || idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">
                        {rev.customerName}
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        {rev.customerCity || "Verified Homeowner"}
                      </span>
                    </div>
                  </div>

                  <div className="flex text-amber-400">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <h4 className="font-bold text-slate-900 text-xs">{rev.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Services Carousel/Grid */}
        {relatedServices.length > 0 && (
          <div className="space-y-6 pt-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700">
                Recommended Additions
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                Frequently Booked Together
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel: any) => (
                <Link
                  key={rel.id}
                  href={`/services/${rel.slug}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-emerald-500 hover:shadow-lg transition flex flex-col group"
                >
                  <div className="relative h-44 w-full bg-slate-100">
                    <Image
                      src={rel.imageUrl}
                      alt={rel.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-emerald-700">
                        {rel.category.replace(/-/g, " ")}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700 transition line-clamp-1">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-sm font-black text-slate-900">₹{rel.basePrice}</span>
                      <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                        View &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
