"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";
import EnhancedChildrenCard from "./children/childrenCard";
import AgeDistributionCard from "./children/ChildrenRangeCard";

const EnfantsCards = () => {
  const [childrensData, setChildrenData] = useState({
    totalChildren: 0,
    byGender: {
      boysCount: 0,
      girlsCount: 0,
    },
    byAgeGroup: {
      "2-3": 0,
      "3-4": 0,
      "4-5": 0,
    },
  });
  const { user } = useUser();

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/children/statistics?admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (!data.success) {
          console.error("Failed to fetch children statistics:", data.message);
          return;
        }
        setChildrenData(data.data);
        console.log("Children statistics fetched successfully:", data);
      } catch (error) {
        console.error("Error fetching children statistics:", error);
      }
    };

    fetchData();
  }, [user]);
  const { theme } = useTheme();

  useEffect(() => {
    // Log the current theme whenever it changes
    console.log("childrensData updated:", childrensData);
  }, [childrensData]);

  const colors = {
    light: {
      bg: "bg-pink-200",
      card: "bg-white/90 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      gradient: {
        primary: "from-emerald-500 to-teal-500",
        secondary: "from-pink-500 to-rose-500",
        tertiary: "from-purple-500 to-indigo-500",
      },
      hover: "hover:shadow-xl",
      progressBg: "bg-gray-200",
    },
    dark: {
      bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
      card: "bg-gray-800/90 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
      },
      gradient: {
        primary: "from-emerald-400 to-teal-400",
        secondary: "from-pink-400 to-rose-400",
        tertiary: "from-purple-400 to-indigo-400",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      progressBg: "bg-gray-700",
    },
  };

  const currentColors = colors[theme];

  return (
    <div
      className={`min-h-screen ${currentColors.bg} p-8 transition-all duration-500`}
    >
      {/* Grid des cartes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* 1. Carte Statistiques Totales */}
        <EnhancedChildrenCard childrensData={childrensData} />

        {/* 2. Carte Catégories d'Âge */}
        <AgeDistributionCard childrenData={childrensData} />
      </div>
    </div>
  );
};

export default EnfantsCards;
