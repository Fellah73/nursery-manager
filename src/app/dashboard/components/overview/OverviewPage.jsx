"use client";

import config from "@/config/environment";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import ChildrenSnapshot from "./ChildrenSnapshot";
import ClassesSnapshot from "./ClassesSnapshot";
import { containerVariants, overviewColors } from "./overviewStaticData";
import SoonestBirthdays from "./SoonestBirthdays";
import StatsGrid from "./StatsGrid";
import UpcomingEvents from "./UpcomingEvents";

const OverviewPage = () => {
  const { theme } = useTheme();
  const { user } = useUser();
  const colors = overviewColors[theme];

  const [childrenData, setChildrenData] = useState(null);
  const [classesData, setClassesData] = useState(null);
  const [eventsData, setEventsData] = useState(null);
  const [statsData, setStatsData] = useState(null);
  const [birthdaysData, setBirthdaysData] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  // children
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/children/statistics?limit=4`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();
        if (result.success) {
          setChildrenData(result.data);
        }
      } catch (error) {
        console.error("Error fetching overview data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // classes
  useEffect(() => {
    const fetchClassRooms = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/classes/statistics?limit=3`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();
        if (result.success) {
          setClassesData(result.data);
        }
      } catch (error) {
        console.error("Error fetching overview data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClassRooms();
  }, [user]);

  // events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/events/statistics?limit=4`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();
        if (result.success) {
          setEventsData(result.data);
        }
      } catch (error) {
        console.error("Error fetching overview data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [user]);

  // stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${config.apiUrl}/settings/statistics`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();
        if (result.success) {
          setStatsData(result.statistics);
        }
      } catch (error) {
        console.error("Error fetching overview data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  // birthdays
  useEffect(() => {
    const fetchBirthdays = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/events/upcoming-birthdays?range=8&limit=3`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();

        if (result.success) {
          setBirthdaysData(result.birthdays);
        }
      } catch (error) {
        console.error("Error fetching overview data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBirthdays();
  }, [user]);

  if (isLoading) {
    return (
      <div
        className={`min-h-screen ${colors.bg} flex items-center justify-center`}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <TrendingUp className={`w-12 h-12 ${colors.text.accent}`} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`h-[3000px] ${colors.bg} p-6`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Stats Grid */}
        {statsData && <StatsGrid stats={statsData} />}

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Children & Classes */}
          <div className="space-y-6">
            {childrenData && <ChildrenSnapshot data={childrenData} />}
            {classesData && <ClassesSnapshot data={classesData} />}
          </div>

          {/* Events & Birthdays */}
          <div className="space-y-6">
            {eventsData && <UpcomingEvents data={eventsData} />}
            {birthdaysData && <SoonestBirthdays data={birthdaysData} />}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OverviewPage;
