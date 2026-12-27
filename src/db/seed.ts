import { db } from "@/db";
import { services, reviews } from "@/db/schema";
import { SERVICE_CATALOG } from "@/db/catalog";
import { notInArray } from "drizzle-orm";

const PROCESS_STEPS = [
  { step: 1, title: "Free Site Inspection", description: "We inspect the area and confirm the final quote at rate-card pricing." },
  { step: 2, title: "Professional Service", description: "Trained team performs the service with professional equipment and materials." },
  { step: 3, title: "Quality Check", description: "Final walkthrough with you to confirm the finish before payment." },
];

// Seeds / syncs the database with the rate-card catalog in catalog.ts:
// Diamond White 40, Granite 30, Italian Repolish 40, New White 45, Kota 40,
// New Italian 60, Silicate Italian 80 (all per sq. ft.), House Cleaning
// 1BHK 2500, Bathroom 1000, Sofa Shampooing 300/seat, Carpet 8-10/sq. ft.
export async function seedDatabase() {
  for (const item of SERVICE_CATALOG) {
    const { id: _id, isActive: _isActive, ...rest } = item;
    void _id;
    void _isActive;
    const values = { ...rest, processSteps: PROCESS_STEPS };
    await db
      .insert(services)
      .values(values)
      .onConflictDoUpdate({ target: services.slug, set: values });
  }
  // Remove services that are no longer on the rate card (best effort: rows
  // referenced by past orders are kept).
  try {
    await db
      .delete(services)
      .where(notInArray(services.slug, SERVICE_CATALOG.map((s) => s.slug)));
  } catch (error) {
    console.error("Could not remove obsolete services:", error);
  }
  const existingReviews = await db.select({ id: reviews.id }).from(reviews).limit(1);
  if (existingReviews.length === 0) {
    await db.insert(reviews).values([
      {
        serviceSlug: "new-italian-marble-polishing",
        customerName: "Rajesh Malhotra",
        customerCity: "South Delhi",
        rating: 5,
        title: "Mirror-like shine restored!",
        comment: "Our Italian marble living room floor was dull and scratched. The Shine & Polish team brought back a glass-like reflection. Highly professional work.",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "sofa-shampooing",
        customerName: "Priya Sharma",
        customerCity: "Gurugram",
        rating: 5,
        title: "Sofa looks brand new",
        comment: "Booked sofa shampooing online in 2 minutes. Deep stains and dust removed completely, fabric smells fresh. Great value.",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "house-cleaning-1bhk",
        customerName: "Amit Verma",
        customerCity: "Noida",
        rating: 5,
        title: "Excellent deep cleaning",
        comment: "Full home deep cleaning before moving in. Kitchen degreasing and bathroom descaling were top class. Transparent pricing, no hidden charges.",
        verifiedPurchase: true,
      },
    ]);
  }
}
