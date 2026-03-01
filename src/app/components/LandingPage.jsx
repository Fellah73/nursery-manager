import { useEffect, useState } from "react";
import AboutSection from "./AboutSection";
import FeaturesSection from "./FeaturesSection";
import Footer from "./Footer";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import ProgramsSection from "./ProgramsSection";
import TestimonialsSection from "./TestimonialsSection";
import config from "@/config/environment";

export default function LandingPage() {
  const [stats, setStats] = useState(null);

  // get stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${config.apiUrl}/settings/statistics`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setStats(data.statistics);
        } else {
          console.error(
            "Failed to fetch stats:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection stats={stats} />
      <FeaturesSection />
      <AboutSection />
      <ProgramsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
