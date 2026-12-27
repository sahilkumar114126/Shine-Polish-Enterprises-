import { db } from "@/db";
import { services, reviews } from "@/db/schema";
import { SERVICE_CATALOG } from "@/db/catalog";
import { inArray, notInArray } from "drizzle-orm";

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
    const { id: _id, isActive: _isActive,...rest } = item;
    void _id;
    void _isActive;
    const values = {...rest, processSteps: PROCESS_STEPS };
    await db.insert(services).values(values).onConflictDoUpdate({ target: services.slug, set: values });
  }
  // Remove services that are no longer on the rate card (best effort: rows
  // referenced by past orders are kept).
  try {
    await db.delete(services).where(notInArray(services.slug, SERVICE_CATALOG.map((s) => s.slug)));
  } catch (error) {
    console.error("Could not remove obsolete services:", error);
  }
  // Remove sample reviews seeded by earlier versions; real reviews are on Google.
  try { await db.delete(reviews).where(inArray(reviews.customerName, ['Rajesh Malhotra', 'Priya Sharma', 'Amit Verma'])); } catch (error) { console.error('Could not remove sample reviews:', error); }
}
