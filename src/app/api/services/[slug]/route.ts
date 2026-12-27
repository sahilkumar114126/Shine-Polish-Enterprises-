import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services, reviews } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { catalogServiceBySlug, catalogServices } from "@/db/catalog";
import { eq, desc, ne } from "drizzle-orm";

function catalogFallback(slug: string) {
  const service = catalogServiceBySlug(slug);
  if (!service) return null;
  return {
    service,
    reviews: [],
    relatedServices: catalogServices().filter((s) => s.slug !== slug).slice(0, 3),
  };
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  try {
    await seedDatabase();
    const matchedService = await db
      .select()
      .from(services)
      .where(eq(services.slug, slug))
      .limit(1);
    if (matchedService.length === 0) {
      const fallback = catalogFallback(slug);
      if (fallback) return NextResponse.json(fallback);
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }
    const service = matchedService[0];
    const serviceReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.serviceSlug, slug))
      .orderBy(desc(reviews.createdAt));
    const relatedServices = await db
      .select()
      .from(services)
      .where(ne(services.slug, slug))
      .limit(3);
    return NextResponse.json({ service, reviews: serviceReviews, relatedServices });
  } catch (error) {
    console.error("Error fetching service details, serving catalog fallback:", error);
    const fallback = catalogFallback(slug);
    if (fallback) return NextResponse.json(fallback);
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }
}
