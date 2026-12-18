import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

export const metadata: Metadata = {
  title: "جمعية شباب ابنينعدي | معًا نصنع الأثر",
  description: "الموقع الرسمي لجمعية شباب ابنينعدي. أخبارنا، مبادراتنا، وفعالياتنا المجتمعية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" className={cairo.variable}><body><FirebaseAnalytics/><SiteHeader />{children}<SiteFooter /></body></html>;
}
