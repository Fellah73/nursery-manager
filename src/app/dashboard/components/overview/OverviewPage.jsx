"use client"; 

import config from "@/config/environment";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import ChildrenSnapshot from "./ChildrenSnapshot";
import ClassesSnapshot from "./ClassesSnapshot";
import StatsGrid from "./StatsGrid";
import UpcomingEvents from "./UpcomingEvents";
import WeeklyMeals from "./WeeklyMeals";
import { containerVariants, overviewColors } from "./overviewStaticData";

const OverviewPage = () => {
  const { theme } = useTheme();
  const { user } = useUser();
  const colors = overviewColors[theme];

  const [data, setData] = useState({
    stats: {
      users: 0,
      children: 0,
      teachers: 0,
      classes: 0,
      events: 0,
      attendance: 0,
      meals: 0,
      schedules: 0,
    },
    attendance: {
      present: 0,
      absent: 0,
      pending: 0,
    },
    upcomingEvents: [],
    weeklyMeals: {},
    classes: [],
    recentActivities: [],
  });

  const [childrenData, setChildrenData] = useState(null);
  const [classesData, setClassesData] = useState(null);
  const [eventsData, setEventsData] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  // children
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${config.apiUrl}/children/statistics`, {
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
        const response = await fetch(`${config.apiUrl}/classes/statistics`, {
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
        const response = await fetch(`${config.apiUrl}/events/statistics`, {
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
        <StatsGrid stats={data.stats} />

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Children & Weekly Meals */}
          <div className="space-y-6">
            {childrenData && <ChildrenSnapshot data={childrenData} />}
            <WeeklyMeals meals={data.weeklyMeals} />
          </div>

          {/* Classes & Events */}
          <div className="space-y-6">
            {classesData && <ClassesSnapshot data={classesData} />}
            {eventsData && <UpcomingEvents data={eventsData} />}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OverviewPage;
