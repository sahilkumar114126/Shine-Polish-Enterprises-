import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { serviceSlug, customerName, customerCity, rating, title, comment } = body;

    if (!serviceSlug || !customerName || !rating || !title || !comment) {
      return NextResponse.json(
        { error: "Please fill out all review fields." },
        { status: 400 }
      );
    }

    const newReview = await db
      .insert(reviews)
      .values({
        serviceSlug,
        customerName,
        customerCity: customerCity || "Verified Homeowner",
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        title,
        comment,
        verifiedPurchase: true,
      })
      .returning();

    return NextResponse.json({ success: true, review: newReview[0] });
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
