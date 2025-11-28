import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaUserShield,
  FaChalkboardTeacher,
  FaUsers,
  FaCrown,
  FaGraduationCap,
  FaHeart,
} from "react-icons/fa";

const StaffCards = () => {
  const { theme } = useTheme();
  const { user } = useUser();

  const [staffData, setStaffData] = useState({
    admins: 0,
    teachers: 0,
    parents: 0,
    superAdmins: 0,
  });

  useEffect(() => {
    const fetchStaffData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/users/statistics?admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (!data.success) {
          console.error("Failed to fetch staff statistics:", data.message);
          return;
        }
        setStaffData(data.users);
      } catch (error) {
        console.error("Error fetching staff statistics:", error);
      }
    };

    fetchStaffData();
  }, []);

  useEffect(() => {
    if (!staffData) return;
    console.log("Staff Data:", staffData);
  }, [staffData]);

  const colors = {
    light: {
      bg: "bg-pink-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
      },
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 to-slate-900",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
      },
    },
  };

  const currentColors = colors[theme];

  const staffCards = [
    {
      id: "admins",
      title: "Administrateurs",
      count: staffData?.byRole?.admins || 0,
      image: "/dashboard/overview/admin.png",
      mainIcon: FaUserShield,
      decorativeIcons: [FaCrown, FaUserShield],
      colors: {
        light: {
          card: "bg-gradient-to-br from-pink-100 to-pink-100",
          border: "border-pink-50",
          accent: "text-pink-600",
          iconBg: "bg-gradient-to-r from-pink-400 to-pink-300",
          countBg: "bg-pink-400/10",
          decorative: "text-pink-300/30",
        },
        dark: {
          card: "bg-gradient-to-br from-pink-500/20 to-pink-900/20",
          border: "border-pink-500/30",
          accent: "text-pink-400",
          iconBg: "bg-gradient-to-r from-pink-600 to-pink-500",
          countBg: "bg-pink-500/20",
          decorative: "text-pink-400/20",
        },
      },
      delay: 0.1,
    },
    {
      id: "teachers",
      title: "Enseignants",
      count: staffData?.byRole?.teachers || 0,
      image: "/dashboard/overview/teacher.png",
      mainIcon: FaChalkboardTeacher,
      decorativeIcons: [FaGraduationCap, FaChalkboardTeacher],
      colors: {
        light: {
          card: "bg-gradient-to-br from-emerald-100 to-emerald-100",
          border: "border-emerald-200",
          accent: "text-emerald-600",
          iconBg: "bg-gradient-to-r from-emerald-500 to-emerald-500",
          countBg: "bg-emerald-500/10",
          decorative: "text-emerald-300/30",
        },
        dark: {
          card: "bg-gradient-to-br from-emerald-900/20 to-emerald-900/20",
          border: "border-emerald-500/30",
          accent: "text-emerald-400",
          iconBg: "bg-gradient-to-r from-emerald-600 to-emerald-600",
          countBg: "bg-emerald-500/20",
          decorative: "text-emerald-400/20",
        },
      },
      delay: 0.3,
    },
    {
      id: "parents",
      title: "Parents",
      count: staffData?.byRole?.parents || 0,
      image: "/dashboard/overview/parent.png",
      mainIcon: FaUsers,
      decorativeIcons: [FaHeart, FaUsers],
      colors: {
        light: {
          card: "bg-gradient-to-br from-blue-100 to-cyan-100",
          border: "border-blue-200",
          accent: "text-blue-600",
          iconBg: "bg-gradient-to-r from-blue-500 to-cyan-500",
          countBg: "bg-blue-500/10",
          decorative: "text-blue-300/30",
        },
        dark: {
          card: "bg-gradient-to-br from-blue-900/20 to-cyan-900/20",
          border: "border-blue-500/30",
          accent: "text-blue-400",
          iconBg: "bg-gradient-to-r from-blue-600 to-cyan-600",
          countBg: "bg-blue-500/20",
          decorative: "text-blue-400/20",
        },
      },
      delay: 0.5,
    },
  ];

  return (
    <div className={`min-h-screen ${currentColors.bg} p-6`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl  md:max-w-7xl mx-auto">
        {staffCards.map((card) => {
          const cardColors = card.colors[theme];

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: card.delay,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
                transition: { duration: 0.3 },
              }}
              className={`
                relative ${cardColors.card} ${cardColors.border} border-2
                rounded-3xl p-6 shadow-xl ${cardColors.shadow} ${cardColors.hoverShadow}
                transition-all duration-500 ease-out overflow-hidden
                backdrop-blur-sm
              `}
            >
              {/* Content */}
              <div className="relative z-10">
                {/* Header with main icon */}
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className={`
                      size-16 rounded-2xl ${cardColors.iconBg}
                      flex items-center justify-center shadow-lg
                    `}
                  >
                    <card.mainIcon className="size-10 text-white" />
                  </motion.div>
                  {/* Title */}
                  <motion.h2
                    className={`text-2xl font-bold ${cardColors.accent} mb-4`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: card.delay + 0.2 }}
                  >
                    {card.title}
                  </motion.h2>
                </div>

                {/* Image */}
                <motion.div
                  className="flex justify-center mb-6"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: card.delay + 0.4 }}
                >
                  <div className="size-36 rounded-full border-2 border-white overflow-hidden shadow-lg backdrop-blur-sm">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 hidden items-center justify-center">
                      <card.mainIcon
                        className={`text-3xl ${cardColors.accent}`}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Count Display */}
                {card.id === "admins" ? (
                  <div className="flex justify-between">
                    <motion.div
                      className="text-center flex-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: card.delay + 0.6 }}
                    >
                      <motion.div
                        className={`text-5xl font-extrabold ${cardColors.accent} mb-2`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        {card.count}
                      </motion.div>
                      <p
                        className={`${currentColors.text.secondary} font-medium tracking-wider text-sm`}
                      >
                        Admin
                      </p>
                    </motion.div>

                    <motion.div
                      className="text-center flex-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: card.delay + 0.7 }}
                    >
                      <motion.div
                        className={`text-5xl font-extrabold text-amber-600 mb-2`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.3,
                        }}
                      >
                        {staffData?.byRole?.superAdmins || 0}
                      </motion.div>
                      <p
                        className={`${currentColors.text.secondary} font-medium tracking-wider text-sm`}
                      >
                        Super Admin
                      </p>
                    </motion.div>
                  </div>
                ) : (
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: card.delay + 0.6 }}
                  >
                    <motion.div
                      className={`text-5xl font-extrabold ${cardColors.accent} mb-2`}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {card.count}
                    </motion.div>
                    <p
                      className={`${currentColors.text.secondary} font-medium tracking-wider text-lg`}
                    >
                      {card.count <= 1
                        ? card.title.slice(0, -1) // Remove the last letter for singular form
                        : card.title}
                    </p>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <motion.div
                  className="mt-6 flex gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: card.delay + 0.8 }}
                >
                  <motion.a
                    href={`/dashboard/${card.id}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      flex-1 text-center w-full py-3 px-4 ${cardColors.iconBg} text-white tracking-widest
                      rounded-xl font-semibold text-sm shadow-md
                      transition-all duration-300
                    `}
                  >
                    Gérer les {card.title}
                  </motion.a>
                </motion.div>
              </div>

              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent 
                           transform -skew-x-12 opacity-0 hover:opacity-100"
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StaffCards;
