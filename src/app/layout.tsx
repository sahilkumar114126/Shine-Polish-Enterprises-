import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Marble Polishing in Delhi NCR at Rs60/sq.ft | Shine & Polish Enterprises",
  description:
    "Shine & Polish Enterprises offers marble polishing in Delhi NCR at Rs60/sq.ft, sofa cleaning and house deep cleaning across Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. Call +91 6362970578 / +91 9369024820 or email shinepolishenterprises@gmail.com for a mirror-like shine.",
  keywords: [
    "marble polishing Delhi NCR",
    "marble polishing in Delhi",
    "marble polishing Gurgaon",
    "marble polishing Noida",
    "marble polish rate Rs60 per square feet",
    "marble polishing service",
    "sofa cleaning service Delhi NCR",
    "house deep cleaning Delhi NCR",
    "shine & polish enterprises",
    "shinepolishenterprises@gmail.com",
    "6362970578",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-100 text-slate-900 antialiased font-sans selection:bg-emerald-200 selection:text-emerald-900">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
