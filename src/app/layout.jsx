'"use client";';
import { Toaster } from "@/components/ui/toaster";
import { UserProvider } from "@/contexts/UserContext";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `Nursery Manager | Where Every Child Shines`,
  description:
    "Welcome to Our Nursery — a safe, stimulating and nurturing environment where children explore, learn and flourish. Discover our programs, balanced meals, activities and events designed for every child's growth.",
  keywords: [
    "nursery",
    "creche",
    "daycare",
    "children",
    "early childhood",
    "programs",
    "balanced meals",
    "activities",
    "events",
    "safe environment",
    "Alger",
    "Algérie",
    "enrollment",
    "child development",
  ],
  openGraph: {
    title: "Children Nursery | Where Every Child Shines",
    description:
      "A safe, stimulating and nurturing environment where children explore, learn and flourish. Discover our programs, meals, activities and events.",
    url: "https://nursery-manager.vercel.app",
    siteName: "Children Nursery",
    images: [
      {
        url: "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/c84f2b10-ca3a-4082-8c5d-e70de35b3c4b.png",
        width: 1200,
        height: 630,
        alt: "Children Nursery - Where Every Child Shines",
      },
    ],
    locale: "fr_DZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Children Nursery | Where Every Child Shines",
    description:
      "A safe, stimulating and nurturing environment where children explore, learn and flourish.",
    images: [
      "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/c84f2b10-ca3a-4082-8c5d-e70de35b3c4b.png",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserProvider>{children}</UserProvider>
        <Toaster />
      </body>
    </html>
  );
}
