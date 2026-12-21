import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services, reviews } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { eq, desc, ne } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await seedDatabase();
    const { slug } = await context.params;

    const matchedService = await db
      .select()
      .from(services)
      .where(eq(services.slug, slug))
      .limit(1);

    if (matchedService.length === 0) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    const service = matchedService[0];

    // Fetch reviews for this service
    const serviceReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.serviceSlug, slug))
      .orderBy(desc(reviews.createdAt));

    // Fetch related services
    const relatedServices = await db
      .select()
      .from(services)
      .where(ne(services.slug, slug))
      .limit(3);

    return NextResponse.json({
      service,
      reviews: serviceReviews,
      relatedServices,
    });
  } catch (error) {
    console.error("Error fetching service details:", error);
    return NextResponse.json({ error: "Failed to fetch service details" }, { status: 500 });
  }
}
