import { db } from "@/db";
import { services, reviews } from "@/db/schema";
import { count, eq } from "drizzle-orm";

export async function seedDatabase() {
  try {
    const existingMarble = await db
      .select()
      .from(services)
      .where(eq(services.slug, "marble-polishing-service"))
      .limit(1);

    // If marble polishing is already seeded with the ₹50/sq.ft rate, don't reseed
    if (existingMarble.length > 0 && existingMarble[0].basePrice === 50) {
      return;
    }

    console.log("Seeding Shine & Polish Enterprises database with ₹50/sq.ft rates...");

    // Delete existing services and reviews to apply updated rates cleanly
    await db.delete(services);
    await db.delete(reviews);

    const seededServices = await db
      .insert(services)
      .values([
        {
          slug: "marble-polishing-service",
          name: "Italian & Natural Marble Diamond Polishing Service (₹50 / Sq. Ft)",
          category: "marble-polishing",
          shortDescription:
            "Restores dull, scratched, and etched marble to a breathtaking wet-look mirror reflection with 7-stage Italian diamond abrasive pads, crystallization & nano-sealant at just ₹50 per square feet.",
          fullDescription:
            "At Shine & Polish Enterprises, we specialize in high-end Italian, Makrana, Statuario, Katni, Botticino, and composite marble restoration. Our master technicians use heavy-duty industrial single-disc rotary machines with 7-stage diamond abrasive pads (ranging from 100 to 3000 grit) to eliminate lippage, surface scratches, and acid etches. We then infuse genuine Italian Klindex fluorosilicate crystallization compounds that chemically bond with the calcium in your stone, producing a brilliant, glass-like liquid mirror shine that repels oil, water, and acidic stains. All work is executed with zero-dust slurry extraction at our transparent flat rate of ₹50 per square feet.",
          basePrice: 50,
          discountedPrice: 65,
          pricingUnit: "₹50 / sq. ft (50 Rs per square feet)",
          durationEstimate: "4 - 6 Hours",
          rating: "4.98",
          reviewCount: 184,
          imageUrl: "/images/marble-polishing-action.jpg",
          galleryUrls: [
            "/images/marble-polishing-action.jpg",
            "/images/marble-floor-reflection.jpg",
            "/images/marble-crystallization.jpg",
          ],
          features: [
            "Flat Transparent Rate: ₹50 Per Square Feet (No Hidden Charges)",
            "7-Stage Diamond Grinding (Removes Etches & Deep Scratches)",
            "Genuine Italian Crystallization Powder for Glass Mirror Shine",
            "Hydrophobic Nano-Sealer (Guards Against Wine, Tea, Oil & Acid Stains)",
            "Edge & Corner Hand-Buffing for Seamless Wall-to-Wall Gloss",
            "Zero Dust Dry/Wet Slurry Extraction Method",
            "Non-Yellowing, Breathable High Durability Formula",
          ],
          processSteps: [
            {
              step: 1,
              title: "On-Site Area Measurement & Gloss Audit",
              description:
                "We calculate exact floor square footage at ₹50/sq.ft and inspect the stone type, testing initial gloss levels.",
            },
            {
              step: 2,
              title: "Waterproof Masking & Protection",
              description:
                "Skirting boards, wooden furniture, and walls are securely masked with waterproof protective film.",
            },
            {
              step: 3,
              title: "7-Grit Wet Diamond Honing",
              description:
                "Using industrial 3HP single-disc floor buffers, we hone with wet diamond resin pads (100, 200, 400, 800, 1500, 3000 grit).",
            },
            {
              step: 4,
              title: "Italian Chemical Crystallization",
              description:
                "Italian Klindex crystallization compounds react thermo-chemically with the stone to produce an authentic glass-like mirror shine.",
            },
            {
              step: 5,
              title: "High-Speed Thermal Buffing & Nano-Seal",
              description:
                "Finished with ultra-fine white polishing pads and fluorosilicone nano-penetrating stain repellant for lasting protection.",
            },
          ],
          options: [
            {
              id: "area_size",
              name: "Floor Area Coverage (at ₹50 / Sq. Ft)",
              type: "select",
              choices: [
                { label: "400 sq. ft (₹20,000 @ ₹50/sq.ft)", priceDelta: 19950, isDefault: true },
                { label: "200 sq. ft (₹10,000 @ ₹50/sq.ft)", priceDelta: 9950 },
                { label: "600 sq. ft (₹30,000 @ ₹50/sq.ft)", priceDelta: 29950 },
                { label: "800 sq. ft (₹40,000 @ ₹50/sq.ft)", priceDelta: 39950 },
                { label: "1,200 sq. ft (₹60,000 @ ₹50/sq.ft)", priceDelta: 59950 },
                { label: "2,000 sq. ft (₹1,00,000 @ ₹50/sq.ft)", priceDelta: 99950 },
                { label: "Per Sq. Ft Rate Booking (₹50 / sq. ft)", priceDelta: 0 },
              ],
            },
            {
              id: "finish_type",
              name: "Desired Gloss Level",
              type: "radio",
              choices: [
                { label: "Ultra Mirror Gloss (100% Reflection)", priceDelta: 0, isDefault: true },
                { label: "Silky Satin Honed Finish (Matte Luxury)", priceDelta: 500 },
                { label: "Deep Antique Patina Finish", priceDelta: 1000 },
              ],
            },
            {
              id: "protection_coat",
              name: "Protective Nano-Seal Coating",
              type: "select",
              choices: [
                { label: "Standard Hydrophobic Sealer (Included)", priceDelta: 0, isDefault: true },
                { label: "Double-Coat Oleophobic Anti-Oil Barrier (+18 Months)", priceDelta: 1200 },
              ],
            },
          ],
          equipmentUsed: [
            "3HP Heavy-Duty Single Disc Floor Rotary Machine",
            "Klindex Diamond Resin Grits (100 - 3000 Grit)",
            "Industrial Slurry Vacuum Extractor",
            "Italian High-Luster Crystallization Powder",
            "Thermal Fiber Buffing Discs",
          ],
          isFeatured: true,
          badge: "₹50 Per Sq. Ft • 100% Mirror Reflection",
        },
        {
          slug: "sofa-cleaning-service",
          name: "Sofa & Upholstery Deep Extraction Spa Cleaning",
          category: "sofa-cleaning",
          shortDescription:
            "Intensive 5-stage shampooing, rotary motorized foam scrubbing, hot water injection-extraction & sanitization for fabric, velvet, and leather sofas.",
          fullDescription:
            "Rejuvenate your favorite couch with Shine & Polish Enterprises' signature upholstery spa. Over months of use, sofas accumulate body oils, food crumbs, pet dander, microscopic dust mites, and stubborn stains that simple vacuuming cannot reach. Our certified upholstery technicians use a handheld electric rotary foam scrubbing tool that gently whips active enzymatic shampoo into deep fibers without soaking the internal foam. Next, an industrial injection-extraction wet vacuum with transparent wand extracts embedded grime, black water, and 99.9% of allergens, followed by botanical deodorization.",
          basePrice: 1499,
          discountedPrice: 1999,
          pricingUnit: "for 3-seater sofa",
          durationEstimate: "1.5 - 2 Hours",
          rating: "4.96",
          reviewCount: 212,
          imageUrl: "/images/sofa-cleaning-action.jpg",
          galleryUrls: [
            "/images/sofa-cleaning-action.jpg",
            "/images/hero-banner.jpg",
          ],
          features: [
            "Handheld Electric Rotary Foam Scrubbing Machine",
            "Industrial Twin-Motor Injection-Extraction Suction",
            "Active Enzymatic Shampoo (Tackles Coffee, Tea & Pet Stains)",
            "Germicidal UV & Heat Anti-Dust-Mite Sanitization",
            "Rapid Drying Time (Ready in 2-3 Hours)",
            "Non-Toxic, Pet & Baby Safe Eco Formulations",
          ],
          processSteps: [
            {
              step: 1,
              title: "Dry High-Filtration Vacuuming",
              description:
                "HEPA high-pressure dry vacuuming to remove loose dirt, dust mites, hair, and grit from deep seams and crevices.",
            },
            {
              step: 2,
              title: "Spot Pre-Treatment & Degreasing",
              description:
                "Enzymatic stain lifters are targeted onto stubborn oil, sweat marks, beverage spills, and pet odors.",
            },
            {
              step: 3,
              title: "Rotary Power Foam Agitation",
              description:
                "Soft-bristled motorized buffer works thick active foam into upholstery fibers, dislodging deeply bound soil.",
            },
            {
              step: 4,
              title: "Deep Injection-Extraction Rinse",
              description:
                "High-pressure clear water injection coupled with powerful suction pulls out all liquefied dirt and soap residue.",
            },
            {
              step: 5,
              title: "Fabric Softening & Botanical Perfuming",
              description:
                "Grooming fabric pile, applying anti-static conditioner, and spritzing clean lavender/citrus freshness.",
            },
          ],
          options: [
            {
              id: "seating_capacity",
              name: "Seating Capacity / Type",
              type: "select",
              choices: [
                { label: "3-Seater Sofa / Couch (₹1,499)", priceDelta: 0, isDefault: true },
                { label: "4-Seater or 3+1 Set (₹1,899)", priceDelta: 400 },
                { label: "5-Seater Set (3+1+1 or 3+2) (₹2,199)", priceDelta: 700 },
                { label: "6-7 Seater L-Shape Sectional (₹2,699)", priceDelta: 1200 },
                { label: "8-9 Seater Large U-Shape Sectional + Lounger (₹3,299)", priceDelta: 1800 },
              ],
            },
            {
              id: "fabric_type",
              name: "Upholstery Material",
              type: "radio",
              choices: [
                { label: "Standard Fabric / Suede / Linen", priceDelta: 0, isDefault: true },
                { label: "Delicate Velvet / Chenille Protection", priceDelta: 300 },
                { label: "Genuine Leather Cleansing & Beeswax Nourishing", priceDelta: 600 },
              ],
            },
            {
              id: "add_ons",
              name: "Protective Guard Add-On",
              type: "select",
              choices: [
                { label: "Standard Sanitization (Included)", priceDelta: 0, isDefault: true },
                { label: "Scotchgard™ Stain & Spill Repellent Nano Shield", priceDelta: 450 },
                { label: "Enzyme Deep Pet Urine / Bio Odor Neutralizer", priceDelta: 350 },
              ],
            },
          ],
          equipmentUsed: [
            "Handheld Electric Rotary Foam Scrubber with Speed Control",
            "Wet & Dry Injection Extraction Machine with Clear Wand",
            "Hypoallergenic Enzymatic Detergent",
            "High-Velocity Turbo Drying Blower",
          ],
          isFeatured: true,
          badge: "Best Seller • ₹1,499 for 3-Seater",
        },
        {
          slug: "house-cleaning-service",
          name: "Complete House Deep Cleaning & Sanitization Service",
          category: "house-cleaning",
          shortDescription:
            "Exhaustive top-to-bottom residential deep cleaning by our uniformed 3-person team. Kitchen degreasing, bathroom descaling, balcony & floor care.",
          fullDescription:
            "Experience the unmatched feeling of walking into an immaculate, fresh home. Our professional 3-person uniformed cleaning crew arrives equipped with heavy-duty steam cleaners, rotary floor scrubbers, eco-friendly hospital-grade sanitizers, and color-coded microfiber towels. We deep clean every square inch: degreasing kitchen cabinets, chimney, and stovetops; removing stubborn hard-water scale and soap scum from bathroom tiles and sanitary fixtures; scrubbing window tracks and balcony railings; and polishing doors, electrical switches, ceiling fans, and floors.",
          basePrice: 4499,
          discountedPrice: 5999,
          pricingUnit: "for 1-2 BHK apartment",
          durationEstimate: "4 - 6 Hours",
          rating: "4.97",
          reviewCount: 238,
          imageUrl: "/images/house-cleaning-team.jpg",
          galleryUrls: [
            "/images/house-cleaning-team.jpg",
            "/images/hero-banner.jpg",
            "/images/marble-floor-reflection.jpg",
          ],
          features: [
            "Dedicated 3-Person Experienced Uniformed Crew",
            "Kitchen Exhaust, Stove & Cabinet Degreasing",
            "Bathroom Acid-Free Descaling & Grout Restoration",
            "Balcony, Window Glass & Track Pressure Cleaning",
            "Door, Baseboard, Switchboard & Fan Sanitization",
            "Machine Floor Scrubbing & High-Shine Buffing",
          ],
          processSteps: [
            {
              step: 1,
              title: "High-Level Cobwebbing & Dusting",
              description:
                "Using telescopic electrostatic brushes, we clear cobwebs, dust crown moldings, chandeliers, and ceiling fans.",
            },
            {
              step: 2,
              title: "Kitchen Grease Breakdown & Disinfection",
              description:
                "Application of food-safe non-toxic degreasing agents on range hoods, backsplashes, gas hobs, and cabinet exteriors/interiors.",
            },
            {
              step: 3,
              title: "Bathroom Lime Scale Removal & Grout Scrub",
              description:
                "Shower enclosures, chrome fittings, commodes, and wall tiles are descaled with ceramic-safe anti-calc solutions.",
            },
            {
              step: 4,
              title: "Balcony, Window & Door Detailing",
              description:
                "Window panes wiped with streak-free squeegees, sliding door tracks vacuumed, balcony railings scrubbed and sanitized.",
            },
            {
              step: 5,
              title: "Machine Floor Buffing & Aromatic Mopping",
              description:
                "Mechanical single-disc floor scrubbing followed by pH-neutral aromatic floor polish that leaves rooms glowing.",
            },
          ],
          options: [
            {
              id: "home_configuration",
              name: "Apartment / House Size",
              type: "select",
              choices: [
                { label: "1 BHK / Studio (Up to 650 sq.ft) (₹4,499)", priceDelta: 0, isDefault: true },
                { label: "2 BHK Apartment (650 - 1,100 sq.ft) (₹5,499)", priceDelta: 1000 },
                { label: "3 BHK Apartment (1,100 - 1,700 sq.ft) (₹6,499)", priceDelta: 2000 },
                { label: "4 BHK Apartment / Duplex (1,700 - 2,400 sq.ft) (₹7,999)", priceDelta: 3500 },
                { label: "Large Villa / Bungalow (2,400 - 3,500 sq.ft) (₹9,999)", priceDelta: 5500 },
              ],
            },
            {
              id: "cleaning_mode",
              name: "Service Occasion",
              type: "radio",
              choices: [
                { label: "Regular Occupied Deep Clean", priceDelta: 0, isDefault: true },
                { label: "Move-In / Move-Out Vacant Clean", priceDelta: 500 },
                { label: "Post-Renovation Paint & Dust Cleaning", priceDelta: 1000 },
              ],
            },
            {
              id: "kitchen_appliances",
              name: "Appliance Interior Deep Clean",
              type: "select",
              choices: [
                { label: "Exterior Only (Included)", priceDelta: 0, isDefault: true },
                { label: "Interior Refrigerator + Microwave Degrease", priceDelta: 500 },
                { label: "Full Kitchen Internal Organizers + Chimney Deep Clean", priceDelta: 900 },
              ],
            },
          ],
          equipmentUsed: [
            "Commercial Grade Wet/Dry Vacuums",
            "High Pressure Steam Sanitizer (140°C)",
            "Rotary Floor Scrubber with Soft Scrub Brush",
            "Telescopic Window Squeegees & Track Brushes",
            "Eco-Certified Green Label Disinfectants",
          ],
          isFeatured: true,
          badge: "3-Person Team • Comprehensive",
        },
        {
          slug: "granite-terrazzo-crystallization",
          name: "Granite & Terrazzo High-Gloss Crystallization Polish",
          category: "marble-polishing",
          shortDescription:
            "Heavy-duty diamond levelling and mirror crystallization for granite, terrazzo, mosaic, and engineered quartz floors at ₹60 per sq. ft.",
          fullDescription:
            "Granite and terrazzo require specialized diamond technology for genuine optical reflection. Shine & Polish Enterprises employs copper-bonded and electroplated diamond abrasives driven by high-torque Italian machines to eliminate lippage, smooth out coarse patches, and impart an unyielding glass-like finish.",
          basePrice: 60,
          discountedPrice: 75,
          pricingUnit: "per sq. ft (₹60 / sq. ft)",
          durationEstimate: "4 - 6 Hours",
          rating: "4.94",
          reviewCount: 96,
          imageUrl: "/images/marble-crystallization.jpg",
          galleryUrls: [
            "/images/marble-crystallization.jpg",
            "/images/marble-floor-reflection.jpg",
          ],
          features: [
            "Transparent Rate: ₹60 Per Square Feet",
            "High-Torque Heavy Grinding for Ultra-Hard Natural Stones",
            "Lippage Leveling for Smooth, Flush Tile Joints",
            "Terrazzo & Mosaic Color Depth Revitalization",
            "Silicate Chemical Hardener for Maximum Scratch Resistance",
            "Industrial Slurry Extraction (Zero Dust in Your Home)",
          ],
          processSteps: [
            {
              step: 1,
              title: "Stone Hardness & Lippage Audit",
              description: "Measuring elevation differences between granite slabs and selecting diamond grit sequences.",
            },
            {
              step: 2,
              title: "Multi-Pass Copper Diamond Grinding",
              description: "Progressive abrasive passes leveling stone joints and stripping cloudy old waxes.",
            },
            {
              step: 3,
              title: "Silicate Densification & Crystallization",
              description: "Penetrating lithium/potassium silicates strengthen stone pores to prevent dusting.",
            },
            {
              step: 4,
              title: "Ultra-High Speed Thermal Glazing",
              description: "Final pass with diamond polishing paste producing an indelible mirror reflection.",
            },
          ],
          options: [
            {
              id: "area_size",
              name: "Surface Area (at ₹60 / Sq. Ft)",
              type: "select",
              choices: [
                { label: "400 sq. ft (₹24,000 @ ₹60/sq.ft)", priceDelta: 23940, isDefault: true },
                { label: "200 sq. ft (₹12,000 @ ₹60/sq.ft)", priceDelta: 11940 },
                { label: "800 sq. ft (₹48,000 @ ₹60/sq.ft)", priceDelta: 47940 },
                { label: "1,200 sq. ft (₹72,000 @ ₹60/sq.ft)", priceDelta: 71940 },
                { label: "Per Sq. Ft Rate Booking (₹60/sq.ft)", priceDelta: 0 },
              ],
            },
          ],
          equipmentUsed: [
            "Heavyweight 4HP Planetary Polishing Machine",
            "Electroplated Diamond Discs (50 to 3000 Grit)",
            "Slurry Hydro-Vac",
            "Lithium Silicate Densifier",
          ],
          isFeatured: false,
          badge: "Heavy Duty • ₹60 / Sq. Ft",
        },
        {
          slug: "marble-countertop-vanity-polishing",
          name: "Marble Countertop, Island & Vanity Restoration",
          category: "marble-polishing",
          shortDescription:
            "Specialized hand-polishing and stain-proofing for kitchen marble islands, dining tables, bathroom vanities, and shower walls.",
          fullDescription:
            "Kitchen countertops and bathroom marble vanities endure daily exposure to lemon juice, vinegar, tea, turmeric, and hard water minerals that cause dull ring marks and etching. Our countertop restoration technicians use variable-speed planetary handheld polishers with water-feed diamond pads to polish away acid etchings, fill minor surface chips, and apply an impregnating food-grade nano-sealer.",
          basePrice: 2499,
          discountedPrice: 3499,
          pricingUnit: "per kitchen island / vanity",
          durationEstimate: "2 - 3 Hours",
          rating: "4.92",
          reviewCount: 78,
          imageUrl: "/images/marble-floor-reflection.jpg",
          galleryUrls: [
            "/images/marble-floor-reflection.jpg",
            "/images/marble-crystallization.jpg",
          ],
          features: [
            "Handheld Wet Diamond Machine Polish for Tight Edges & Corners",
            "Food-Grade Odorless Nano Stain Barrier",
            "Color-Matched Epoxy Fill for Chips and Pinhole Pits",
            "Safe for Italian Statuario, Calacatta, Onyx & Makrana",
          ],
          processSteps: [
            {
              step: 1,
              title: "Etch & Ring Mark Diagnosis",
              description: "Inspecting acid corrosion and mineral crusts along sink rims and faucet joints.",
            },
            {
              step: 2,
              title: "Micro-Diamond Hand Buffing",
              description: "Targeted diamond honing with splash guards protecting nearby cabinetry and appliances.",
            },
            {
              step: 3,
              title: "Food-Safe Crystallization & Sealing",
              description: "Sealing against mustard, turmeric, wine, and tomato acid penetration.",
            },
          ],
          options: [
            {
              id: "countertop_count",
              name: "Quantity & Scope",
              type: "select",
              choices: [
                { label: "1 Large Kitchen Island or Dining Table (₹2,499)", priceDelta: 0, isDefault: true },
                { label: "Full Kitchen L-Shape Counter + Island (₹3,499)", priceDelta: 1000 },
                { label: "Kitchen Counters + 2 Bathroom Vanities (₹4,499)", priceDelta: 2000 },
              ],
            },
          ],
          equipmentUsed: [
            "Variable Speed Water-Feed Handheld Polisher",
            "Flexible Diamond Flap Discs",
            "Odorless Impregnating Nano-Fluoropolymer Sealer",
          ],
          isFeatured: false,
          badge: "Food-Safe • Stain Repellent",
        },
        {
          slug: "luxury-residence-all-in-one-combo",
          name: "Shine & Polish Supreme Luxury Residence Combo",
          category: "commercial",
          shortDescription:
            "The ultimate full-home revitalization package: Complete 3 BHK Deep House Cleaning + Living & Dining Marble Crystallization + 5-Seater Sofa Spa.",
          fullDescription:
            "Transform your entire home in a single coordinated day! The Shine & Polish Supreme Combo combines all three of our master services at an unbeatable package rate. A dedicated 4-technician crew handles your complete home deep cleaning, executes multi-grit diamond marble polishing in your living and dining areas, and brings your upholstered sofas back to showroom elegance with deep foam extraction.",
          basePrice: 14999,
          discountedPrice: 19999,
          pricingUnit: "complete all-inclusive package",
          durationEstimate: "6 - 8 Hours (Same-Day)",
          rating: "4.99",
          reviewCount: 310,
          imageUrl: "/images/hero-banner.jpg",
          galleryUrls: [
            "/images/hero-banner.jpg",
            "/images/marble-polishing-action.jpg",
            "/images/sofa-cleaning-action.jpg",
            "/images/house-cleaning-team.jpg",
          ],
          features: [
            "Complete 3-4 BHK Deep House Cleaning (Kitchen + Bathrooms + Balcony)",
            "Living & Dining Hall Marble Floor Crystallization & Polish (Up to 500 sq.ft @ ₹50/sq.ft value)",
            "5-Seater Sofa & 4 Cushions Shampoo & Deep Extraction Clean",
            "Dedicated 4-Specialist Team with Master Lead Technician",
            "Free Inspection & 100% Satisfaction or Free Re-Clean Guarantee",
            "Save ₹5,000 compared to booking services individually",
          ],
          processSteps: [
            {
              step: 1,
              title: "Pre-Service Walkthrough & Staging",
              description: "Lead technician coordinates tasks to ensure clean furniture is protected while floors are polished.",
            },
            {
              step: 2,
              title: "Simultaneous Kitchen & Bathroom Deep Sanitization",
              description: "House cleaning team tackles grease, descaling, windows, and ceiling fans.",
            },
            {
              step: 3,
              title: "Living Room Marble Grinding & Crystallization",
              description: "Floor team executes diamond honing and Italian crystallization for a flawless wet look.",
            },
            {
              step: 4,
              title: "Upholstery Sofa Extraction Spa",
              description: "Deep foam scrub and extraction of all sofas, cushions, and fabric headboards.",
            },
            {
              step: 5,
              title: "Final Joint Inspection & Handover",
              description: "Detailed quality checklist signed off by the homeowner with gloss meter reading.",
            },
          ],
          options: [
            {
              id: "combo_size",
              name: "Apartment Size",
              type: "select",
              choices: [
                { label: "2-3 BHK Apartment (Standard Combo) (₹14,999)", priceDelta: 0, isDefault: true },
                { label: "4 BHK / Penthouse (Expanded Marble & Team) (₹18,999)", priceDelta: 4000 },
                { label: "Independent Luxury Villa / Duplex (₹24,999)", priceDelta: 10000 },
              ],
            },
          ],
          equipmentUsed: [
            "Full Fleet: 3HP Floor Rotary Machine, Slurry Vac, Foam Sofa Scrubber, Steam Disinfectant, Window Squeegees",
          ],
          isFeatured: true,
          badge: "Ultimate Value • Save ₹5,000",
        },
      ])
      .returning();

    // Insert reviews
    await db.insert(reviews).values([
      {
        serviceSlug: "marble-polishing-service",
        customerName: "Ramesh Sharma",
        customerCity: "HSR Layout",
        rating: 5,
        title: "Incredible mirror finish at exact ₹50/sq.ft!",
        comment:
          "Our 10-year-old Italian Botticino marble had turned hazy and scratched. Shine & Polish Enterprises quoted ₹50 per square feet and delivered stunning glass-like reflections. The whole hall now mirrors the balcony lighting like liquid glass! Clean, zero dust, and very polite team.",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "marble-polishing-service",
        customerName: "Ananya Deshmukh",
        customerCity: "Koramangala",
        rating: 5,
        title: "Exceptional craftsmanship and genuine crystallization",
        comment:
          "I was hesitant to let anyone touch our Statuario marble floor. The technician was extremely knowledgeable, masked all skirting boards, and used genuine Italian compounds. The finish is stunning, we can literally see our own reflections walking across the hall!",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "sofa-cleaning-service",
        customerName: "Vikram Malhotra",
        customerCity: "Indiranagar",
        rating: 5,
        title: "Completely removed 3-year-old coffee & pet stains!",
        comment:
          "The technician came with a specialized rotary foam brush and wet extractor. When he showed me the dirty water tank, I was shocked at what was lurking in our couch. Our grey velvet sectional smells fresh, feels soft, and looks showroom new.",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "house-cleaning-service",
        customerName: "Pooja Hegde",
        customerCity: "Whitefield",
        rating: 5,
        title: "Hardest working 3-person team I have ever hired",
        comment:
          "They wore matching green overalls and yellow gloves just like the photos. Kitchen grease that had resisted all supermarket sprays vanished. The tiles gleam, balcony glass is crystal clear, and the whole house feels like a 5-star suite.",
        verifiedPurchase: true,
      },
      {
        serviceSlug: "luxury-residence-all-in-one-combo",
        customerName: "Sanjay & Meera Iyer",
        customerCity: "JP Nagar",
        rating: 5,
        title: "Best investment for our new home move-in",
        comment:
          "Booked the Supreme Combo right before moving in. In one day they polished our 800 sq.ft marble hall at ₹50/sq.ft, deep-cleaned the entire house, and shampooed our sectional. Tremendous work ethic. Highly recommended!",
        verifiedPurchase: true,
      },
    ]);

    console.log("Database seeded successfully with", seededServices.length, "services with updated ₹50/sq.ft rates!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
