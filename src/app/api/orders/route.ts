import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      customerName,
      customerEmail,
      customerPhone,
      address,
      apartment,
      city,
      postalCode,
      serviceDate,
      timeSlot,
      propertyType = "apartment",
      specialNotes = "",
      paymentMethod = "cod",
      items = [],
      subtotal,
      discount = 0,
      tax = 0,
      totalAmount,
    } = body;

    if (!customerName || !customerEmail || !customerPhone || !address || !city || !serviceDate || !timeSlot) {
      return NextResponse.json(
        { error: "Please fill in all required customer and location fields." },
        { status: 400 }
      );
    }

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty. Please select at least one service." },
        { status: 400 }
      );
    }

    // Generate readable booking reference
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `SP-${new Date().getFullYear()}-${randomSuffix}`;

    const newOrder = await db
      .insert(orders)
      .values({
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        address,
        apartment: apartment || null,
        city,
        postalCode,
        serviceDate,
        timeSlot,
        propertyType,
        specialNotes: specialNotes || null,
        paymentMethod,
        paymentStatus: paymentMethod === "card" || paymentMethod === "upi" ? "paid" : "pay_on_completion",
        subtotal: Math.round(Number(subtotal) || 0),
        discount: Math.round(Number(discount) || 0),
        tax: Math.round(Number(tax) || 0),
        totalAmount: Math.round(Number(totalAmount) || 0),
        orderStatus: "confirmed",
        technicianName: "Master Specialist Team (Shine & Polish)",
      })
      .returning();

    const createdOrderId = newOrder[0].id;

    // Insert order items
    if (items.length > 0) {
      await db.insert(orderItems).values(
        items.map((item: any) => ({
          orderId: createdOrderId,
          serviceId: item.serviceId || null,
          serviceName: item.serviceName || item.name,
          serviceSlug: item.serviceSlug || item.slug,
          imageUrl: item.imageUrl || null,
          selectedOptions: item.selectedOptions || {},
          scheduledDate: item.scheduledDate || serviceDate,
          scheduledTime: item.scheduledTime || timeSlot,
          quantity: item.quantity || 1,
          unitPrice: Math.round(Number(item.unitPrice || item.price || 0)),
          totalPrice: Math.round(
            Number(item.totalPrice || (item.price ? item.price * (item.quantity || 1) : 0))
          ),
        }))
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      order: newOrder[0],
    });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Failed to process booking." }, { status: 500 });
  }
}
