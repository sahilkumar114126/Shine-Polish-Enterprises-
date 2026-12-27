import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { catalogServices } from "@/db/catalog";
import { ilike, eq, or, and, desc, asc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const sort = searchParams.get("sort") || "featured";
  try {
    await seedDatabase();
    const conditions = [];
    if (category && category !== "all") {
      conditions.push(eq(services.category, category));
    }
    if (search && search.trim() !== "") {
      const pattern = `%${search.trim()}%`;
      conditions.push(
        or(
          ilike(services.name, pattern),
          ilike(services.shortDescription, pattern),
          ilike(services.fullDescription, pattern)
        )
      );
    }
    let orderByClause;
    if (sort === "price-low") orderByClause = asc(services.basePrice);
    else if (sort === "price-high") orderByClause = desc(services.basePrice);
    else if (sort === "rating") orderByClause = desc(services.rating);
    else orderByClause = desc(services.isFeatured);
    const data =
      conditions.length > 0
        ? await db.select().from(services).where(and(...conditions)).orderBy(orderByClause)
        : await db.select().from(services).orderBy(orderByClause);
    if (data.length > 0) return NextResponse.json({ services: data });
    // Database is reachable but empty: serve the rate-card catalog.
    return NextResponse.json({ services: catalogServices({ category, search, sort }) });
  } catch (error) {
    // Database unreachable (e.g. DATABASE_URL not configured): serve the
    // built-in rate-card catalog instead of failing the storefront.
    console.error("Error fetching services, serving catalog fallback:", error);
    return NextResponse.json({ services: catalogServices({ category, search, sort }) });
  }
}
