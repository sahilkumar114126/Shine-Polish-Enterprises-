import { pgTable, serial, text, integer, numeric, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(), // 'marble-polishing' | 'sofa-cleaning' | 'house-cleaning' | 'commercial'
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  basePrice: integer("base_price").notNull(),
  discountedPrice: integer("discounted_price"),
  pricingUnit: text("pricing_unit").notNull(),
  durationEstimate: text("duration_estimate").notNull(),
  rating: numeric("rating", { precision: 3, scale: 2 }).default("4.95"),
  reviewCount: integer("review_count").default(120),
  imageUrl: text("image_url").notNull(),
  galleryUrls: jsonb("gallery_urls").$type<string[]>().default([]),
  features: jsonb("features").$type<string[]>().default([]),
  processSteps: jsonb("process_steps").$type<
    { step: number; title: string; description: string }[]
  >().default([]),
  options: jsonb("options").$type<
    {
      id: string;
      name: string;
      type: "select" | "radio" | "checkbox";
      choices: { label: string; priceDelta: number; isDefault?: boolean }[];
    }[]
  >().default([]),
  equipmentUsed: jsonb("equipment_used").$type<string[]>().default([]),
  isFeatured: boolean("is_featured").default(false),
  badge: text("badge"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").unique().notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  address: text("address").notNull(),
  apartment: text("apartment"),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  serviceDate: text("service_date").notNull(),
  timeSlot: text("time_slot").notNull(),
  propertyType: text("property_type").notNull(),
  specialNotes: text("special_notes"),
  paymentMethod: text("payment_method").notNull(),
  paymentStatus: text("payment_status").notNull().default("pending"),
  subtotal: integer("subtotal").notNull(),
  discount: integer("discount").notNull().default(0),
  tax: integer("tax").notNull().default(0),
  totalAmount: integer("total_amount").notNull(),
  orderStatus: text("order_status").notNull().default("confirmed"),
  technicianName: text("technician_name").default("Master Specialist Team (Shine & Polish)"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id, { onDelete: "cascade" }),
  serviceId: integer("service_id").references(() => services.id),
  serviceName: text("service_name").notNull(),
  serviceSlug: text("service_slug").notNull(),
  imageUrl: text("image_url"),
  selectedOptions: jsonb("selected_options").$type<Record<string, string>>().default({}),
  scheduledDate: text("scheduled_date"),
  scheduledTime: text("scheduled_time"),
  quantity: integer("quantity").notNull().default(1),
  unitPrice: integer("unit_price").notNull(),
  totalPrice: integer("total_price").notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  serviceSlug: text("service_slug").notNull(),
  customerName: text("customer_name").notNull(),
  customerCity: text("customer_city").notNull().default("Downtown"),
  rating: integer("rating").notNull().default(5),
  title: text("title").notNull(),
  comment: text("comment").notNull(),
  verifiedPurchase: boolean("verified_purchase").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  serviceInterest: text("service_interest").notNull(),
  estimatedArea: text("estimated_area"),
  message: text("message"),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});
