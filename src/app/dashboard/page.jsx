"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import EnfantsCards from "./components/childrenSections";
import DailyMenu from "./components/menuSection";
import NurseryOverviewNavbar from "./components/navbar";
import StaffCards from "./components/staffSection";

export default function page() {
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState("enfants");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "enfants":
        return <EnfantsCards />;
      case "menu":
        return <DailyMenu />;
      case "staff":
        return <StaffCards />;
      default:
        return <DailyMenu />;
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
      <div className="flex-1">
        <AnimatePresence mode="wait">{renderActiveSection()}</AnimatePresence>
      </div>
    </div>
  );
}
