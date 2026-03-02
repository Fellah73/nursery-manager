import config from "@/config/environment";
import { useEffect, useState } from "react";
import FeaturesSection from "./FeaturesSection";
import Footer from "./Footer";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import ProgramsSection from "./ProgramsSection";
import TestimonialsSection from "./TestimonialsSection";
import EventsSection from "./EventSection";

export default function LandingPage() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState(null);
  const [eventsStats, setEventsStats] = useState(null);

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

  // get events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${config.apiUrl}/events/latest`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setEvents(data.events);
        } else {
          console.error(
            "Failed to fetch events:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  // get events stats
  useEffect(() => {
    const fetchEventsStats = async () => {
      try {
        const res = await fetch(`${config.apiUrl}/events/statistics`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setEventsStats(data.data.type);
        } else {
          console.error(
            "Failed to fetch events:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEventsStats();
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection stats={stats} />
      <FeaturesSection />
      <EventsSection eventsData={events} statsData={eventsStats} />
      <ProgramsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
