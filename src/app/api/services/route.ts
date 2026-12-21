import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { ilike, eq, or, and, desc, asc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await seedDatabase();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "featured";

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

    let query = db.select().from(services);

    let orderByClause;
    if (sort === "price-low") {
      orderByClause = asc(services.basePrice);
    } else if (sort === "price-high") {
      orderByClause = desc(services.basePrice);
    } else if (sort === "rating") {
      orderByClause = desc(services.rating);
    } else {
      orderByClause = desc(services.isFeatured);
    }

    const data =
      conditions.length > 0
        ? await db
            .select()
            .from(services)
            .where(and(...conditions))
            .orderBy(orderByClause)
        : await db.select().from(services).orderBy(orderByClause);

    return NextResponse.json({ services: data });
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}
