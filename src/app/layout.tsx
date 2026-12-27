import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Shine & Polish Enterprises | Marble Polish in Delhi NCR at ₹60/Sq.Ft, Sofa & House Cleaning",
  description:
    "Shine & Polish Enterprises - Marble Polishing at ₹60/sq.ft, Sofa Cleaning & House Deep Cleaning. Call +91 6362970578 / +91 9369024820 or email shinepolishenterprises@gmail.com. mirror-like shine.",
  keywords: [
    "marble polish 50rs per square feet",
    "marble polish rate 50rs",
    "marble polish service",
    "sofa cleaning service",
    "house cleaning service",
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
