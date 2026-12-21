import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, serviceInterest, estimatedArea, message } = body;

    if (!name || !phone || !serviceInterest) {
      return NextResponse.json(
        { error: "Name, phone number, and service interest are required." },
        { status: 400 }
      );
    }

    const created = await db
      .insert(inquiries)
      .values({
        name,
        phone,
        email: email || null,
        serviceInterest,
        estimatedArea: estimatedArea || null,
        message: message || null,
      })
      .returning();

    return NextResponse.json({ success: true, inquiry: created[0] });
  } catch (error) {
    console.error("Error creating inquiry:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
