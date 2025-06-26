"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import EnfantsCards from "./components/childrenSections";
import NurseryOverviewNavbar from "./components/navbar";

export default function page() {
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState("enfants");
  useEffect(() => {
    console.log("Active section:", activeSection);
  }, [activeSection]);

  const renderActiveSection = () => {
    switch (activeSection) {
      case "enfants":
        return <EnfantsCards />;
      case "menu":
        return <EnfantsCards />;
      case "staff":
        return <EnfantsCards />;
      default:
        return <EnfantsCards />;
    }
  };

  return (
    <div
      className={`flex flex-col min-h-screen ${
        theme === "dark" ? "bg-gray-900" : "bg-pink-200"
      }`}
    >
      {/* Navbar fixe */}
      <div className="sticky top-0 z-30">
        <NurseryOverviewNavbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </div>

      {/* Container principal avec défilement horizontal */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">{renderActiveSection()}</AnimatePresence>
      </div>
    </div>
  );
}
