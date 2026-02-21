"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";
import EnhancedChildrenCard from "./childrenCard";
import AgeDistributionCard from "./ChildrenRangeCard";
import { childrenSectionColors } from "./overviewStaticData";
import config from "@/config/environment";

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
          `${config.apiUrl}/children/statistics?admin_id=${user.id}`,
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
      } catch (error) {
        console.error("Error fetching children statistics:", error);
      }
    };

    fetchData();
  }, [user]);
  const { theme } = useTheme();

  const currentColors = childrenSectionColors[theme];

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
