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
