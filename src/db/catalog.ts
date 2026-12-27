// Built-in service catalog (rate card). Used to seed the database and as a
// fallback whenever the database is empty or unreachable, so the storefront
// always lists services and Add to Cart keeps working.
const POLISH_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";
const CLEAN_IMG =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80";
const SOFA_IMG =
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80";
const BATH_IMG =
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80";

type Row = [
  slug: string,
  name: string,
  category: string,
  basePrice: number,
  pricingUnit: string,
  imageUrl: string,
  badge: string | null,
];

const ROWS: Row[] = [
  ["diamond-white-marble-polishing", "Diamond White Marble Polishing", "marble-polishing", 40, "per sq. ft.", POLISH_IMG, "Popular"],
  ["granite-polishing", "Granite Polishing", "marble-polishing", 30, "per sq. ft.", POLISH_IMG, null],
  ["italian-marble-repolish", "Italian Marble Repolish", "marble-polishing", 40, "per sq. ft.", POLISH_IMG, null],
  ["new-white-marble-polishing", "New White Marble Polishing", "marble-polishing", 45, "per sq. ft.", POLISH_IMG, null],
  ["kota-stone-polishing", "Kota Stone Polishing", "marble-polishing", 40, "per sq. ft.", POLISH_IMG, null],
  ["new-italian-marble-polishing", "New Italian Marble Polishing", "marble-polishing", 60, "per sq. ft.", POLISH_IMG, "Bestseller"],
  ["silicate-italian-marble-polishing", "Silicate Italian Marble Polishing", "marble-polishing", 80, "per sq. ft.", POLISH_IMG, "Premium"],
  ["house-cleaning-1bhk", "House Cleaning (1 BHK)", "house-cleaning", 2500, "per home", CLEAN_IMG, "Popular"],
  ["bathroom-cleaning", "Bathroom Cleaning", "house-cleaning", 1000, "per bathroom", BATH_IMG, null],
  ["sofa-shampooing", "Sofa Shampooing", "sofa-cleaning", 300, "per seat", SOFA_IMG, null],
  // Rate card: carpet cleaning is Rs.8-10 per sq. ft.; base price is the
  // starting rate and the range is shown in the pricing unit.
  ["carpet-cleaning", "Carpet Cleaning", "house-cleaning", 8, "per sq. ft. (Rs.8-10)", CLEAN_IMG, null],
];

export const SERVICE_CATALOG = ROWS.map(
  ([slug, name, category, basePrice, pricingUnit, imageUrl, badge], i) => ({
    id: i + 1,
    slug,
    name,
    category,
    shortDescription: `${name} by Shine & Polish Enterprises at Rs.${basePrice} ${pricingUnit}.`,
    fullDescription: `Professional ${name.toLowerCase()} by Shine & Polish Enterprises. Rate: Rs.${basePrice} ${pricingUnit}. Final quote confirmed after a free site inspection.`,
    basePrice,
    discountedPrice: null as number | null,
    pricingUnit,
    durationEstimate: "As per area",
    rating: "4.9",
    reviewCount: 100,
    imageUrl,
    galleryUrls: [imageUrl],
    features: ["Trained professionals", "Quality materials", "Transparent rate-card pricing"],
    options: [] as Array<{
      id: string;
      name: string;
      type: "select" | "radio" | "checkbox";
      choices: Array<{ label: string; priceDelta: number; isDefault?: boolean }>;
    }>,
    equipmentUsed: ["Professional equipment"],
    badge,
    isFeatured: badge !== null,
    isActive: true,
  })
);

export function catalogServices(opts?: {
  category?: string | null;
  search?: string | null;
  sort?: string | null;
}) {
  let list = SERVICE_CATALOG.filter((s) => s.isActive);
  if (opts?.category && opts.category !== "all") {
    list = list.filter((s) => s.category === opts.category);
  }
  if (opts?.search) {
    const q = opts.search.toLowerCase();
    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
  }
  const sorted = [...list];
  if (opts?.sort === "price-low") sorted.sort((a, b) => a.basePrice - b.basePrice);
  if (opts?.sort === "price-high") sorted.sort((a, b) => b.basePrice - a.basePrice);
  if (opts?.sort === "rating") sorted.sort((a, b) => Number(b.rating) - Number(a.rating));
  return sorted;
}

export function catalogServiceBySlug(slug: string) {
  return SERVICE_CATALOG.find((s) => s.slug === slug) ?? null;
}
