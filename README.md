# Shine & Polish Enterprises 🪞✨

A modern, high-conversion e-commerce and online service booking platform for **Shine & Polish Enterprises**, specializing in:
- **Italian & Natural Marble Diamond Polishing** at **₹60 / Sq. Ft** (Flat transparent rate with 100% Mirror Finish Guarantee)
- **Sofa & Upholstery Deep Extraction Foam Spa Cleaning**
- **Complete Residential & Commercial Deep House Cleaning**

---

## 📞 Direct Contact & Verified Links

- **Phone & WhatsApp**: `+91 6362970578 / +91 9369024820`
- **Email**: `shinepolishenterprises@gmail.com`
- **Instagram**: [https://www.instagram.com/shinepolishenterprises](https://www.instagram.com/shinepolishenterprises?gwpx=MzN1ZWt2dm1qbGU0)
- **Google Business Profile**: [Shine & polish Enterprises on Google (4.9 ★)](https://share.google/JsvAflZCEwBoBI2r0)

---

## 🚀 Key Features

1. **Service Catalog & Product Grid**:
   - Italian & Natural Marble Diamond Crystallization Polish (₹60 / sq. ft)
   - Sofa Deep Foam Extraction Cleaning
   - Complete House Deep Cleaning (3-Person Uniformed Crew)
   - Granite & Terrazzo Crystallization Polish
   - Marble Countertop & Vanity Restoration
   - Supreme All-In-One Residence Revitalization Package
2. **Interactive Rate & Quote Calculator**:
   - Dynamic square footage slider calculating exact costs at ₹60/sq.ft in Indian Rupees (₹).
   - Instant callback request form.
3. **Interactive Before & After Transformation Slider**:
   - Visual comparison showing dull stone vs. 100% liquid mirror reflection.
4. **Real On-Site Service Photo Showcase**:
   - Authentic on-site photos of industrial floor rotary machines, crystal reflections, 3-person cleaning crew, and sofa rotary foam extraction.
5. **Customizable Booking Pages**:
   - Dynamic room and area size selection, luster finish preferences, preferred date and arrival time window.
   - Customer review submission system.
6. **Booking Cart & Slide-Over Drawer**:
   - Persistent cart, promo code support (`SHINE10`, `FIRSTSHINE`), and itemized options breakdown.
7. **Streamlined Checkout**:
   - Customer contact details, service location, property type, scheduled arrival window, and flexible payment ("Pay on Completion" or online card).
8. **Confirmation & Receipt Generator**:
   - Instant booking reference (e.g. `SP-2026-XXXX`), appointment logistics, printable receipt, and direct dispatch hotline.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Icons**: Lucide React
- **Language**: TypeScript

---

## 🌐 Deploying to Vercel (Step-by-Step)

### 1. Import Repository
1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New Project"** and select **"Import Git Repository"**.
3. Choose `Shine-Polish-Enterprises-` or enter `https://github.com/sahilkumar114126/Shine-Polish-Enterprises-.git`.

### 2. Configure Environment Variables
In the Vercel project settings, add the following environment variable:
- `DATABASE_URL`: Your PostgreSQL database connection string (e.g., from [Neon](https://neon.tech), [Supabase](https://supabase.com), or Vercel Postgres).
  ```
  DATABASE_URL=postgresql://user:password@host:5432/dbname?sslmode=require
  ```
*(If you connect Vercel Postgres or Neon via the Vercel Marketplace, `POSTGRES_URL` will be automatically populated, which is also supported!)*

### 3. Deploy
1. Click **"Deploy"**.
2. Vercel will build and deploy the Next.js application automatically.
3. Once deployed, the database tables and services will automatically seed on first visit.

---

## 💻 Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/sahilkumar114126/Shine-Polish-Enterprises-.git
   cd Shine-Polish-Enterprises-
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env and configure your PostgreSQL connection string
   ```

4. Push the database schema:
   ```bash
   npx drizzle-kit push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

6. Build for production:
   ```bash
   npm run build
   npm run start
   ```
