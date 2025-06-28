"use client";
import { useSidebar } from "@/contexts/SideBardContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { sidebarItems } from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [hoveredItem, setHoveredItem] = useState(null);
  const pathname = usePathname();
  const { theme } = useTheme();
  const { user, accessRoles } = useUser();

  useEffect(() => {
    console.log("Current pathname:", pathname);
    const currentTab = sidebarItems.find(
      (item) => item.href && pathname === item.href
    );

    if (currentTab) {
      setActiveTab(currentTab.id);
    } else {
      setActiveTab("dashboard");
    }
  }, [pathname]);

  const colors = {
    light: {
      bg: "bg-pink-50",
      border: "border-gray-200",
      item: {
        default: "text-gray-600 hover:text-gray-900",
        defaultBg:
          "hover:bg-gradient-to-r hover:from-gray-50 hover:to-slate-50",
        active: "text-emerald-700",
        activeBg: "bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50",
        activeBorder: "border-emerald-500",
        shadow: "shadow-emerald-100",
      },
      accent: "bg-gradient-to-r from-emerald-400 to-teal-400",
      sparkle: "text-emerald-400",
    },
    dark: {
      bg: "bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900",
      border: "border-gray-700",
      item: {
        default: "text-gray-300 hover:text-gray-100",
        defaultBg:
          "hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-slate-800/50",
        active: "text-emerald-300",
        activeBg:
          "bg-gradient-to-r from-emerald-900/40 via-teal-900/40 to-emerald-900/40",
        activeBorder: "border-emerald-400",
        shadow: "shadow-emerald-900/20",
      },
      accent: "bg-gradient-to-r from-emerald-500 to-teal-500",
      sparkle: "text-emerald-400",
    },
  };

  const currentColors = colors[theme];

  const handleNavigation = (href) => {
    window.location.href = href;
  };

  const { isSidebarOpen } = useSidebar();
  const containerVariants = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
    exit: {
      x: -2000,
      transition: {
        duration: 1.8,
        ease: "easeInOut",
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {isSidebarOpen && (
        <>
          <motion.div
            key="sidebar"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`
            z-40 fixed left-0 top-24 bottom-0 w-64 
            ${currentColors.bg} 
            shadow-xl border-r-2 ${currentColors.border} 
            transition-all duration-500 ease-in-out 
            flex flex-col
        backdrop-blur-xl
      `}
          >
            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
              {/* Items de navigation */}
              <div className="px-4 py-6 space-y-2">
                <AnimatePresence>
                  {sidebarItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isHovered = hoveredItem === item.id;

                    if (!accessRoles(item.id)) return null;

                    return (
                      <motion.div
                        key={item.id}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ delay: index * 0.05 }}
                        onMouseEnter={() => setHoveredItem(item.id)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className="relative"
                      >
                        {/* Indicateur actif */}
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className={`absolute left-0 top-0 bottom-0 w-1 ${currentColors.accent} rounded-r-full`}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                          />
                        )}

                        <motion.a
                          whileHover={{ x: 4, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleNavigation(item.href)}
                          className={`
                    w-full flex items-center justify-between
                    px-4 py-3 ml-2 rounded-2xl 
                    transition-all duration-300 cursor-pointer
                    ${
                      isActive
                        ? `${currentColors.item.activeBg} ${currentColors.item.active} border-l-4 ${currentColors.item.activeBorder} ${currentColors.item.shadow} shadow-lg`
                        : `${currentColors.item.default} ${currentColors.item.defaultBg}`
                    }
                    group relative overflow-hidden
                  `}
                        >
                          <div className="flex items-center space-x-3 z-10">
                            <motion.div
                              animate={
                                isActive
                                  ? {
                                      rotate: [0, 10, -10, 0],
                                      scale: [1, 1.1, 1],
                                    }
                                  : {}
                              }
                              transition={{
                                duration: 2,
                                repeat: isActive ? Infinity : 0,
                              }}
                            >
                              {Icon && <Icon className="w-5 h-5" />}
                            </motion.div>
                            <span className="font-medium tracking-wide">
                              {item.label}
                            </span>
                          </div>

                          {/* Flèche pour l'item actif */}
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{
                              opacity: isActive || isHovered ? 1 : 0,
                              x: isActive || isHovered ? 0 : -10,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </motion.div>

                          {/* Effet de brillance au hover */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                            initial={{ x: "-100%" }}
                            animate={{ x: isHovered ? "200%" : "-100%" }}
                            transition={{ duration: 0.6 }}
                          />

                          {/* Particules pour l'item actif */}
                          {isActive && (
                            <>
                              <motion.div
                                className="absolute top-2 right-4 w-1 h-1 bg-emerald-400 rounded-full"
                                animate={{
                                  scale: [0, 1, 0],
                                  opacity: [0, 1, 0],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: Math.random() * 2,
                                }}
                              />
                              <motion.div
                                className="absolute bottom-3 right-8 w-1.5 h-1.5 bg-teal-400 rounded-full"
                                animate={{
                                  scale: [0, 1, 0],
                                  opacity: [0, 1, 0],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: Math.random() * 2,
                                }}
                              />
                            </>
                          )}
                        </motion.a>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="px-4 py-4"
            >
              <div
                className={`h-px w-full ${currentColors.accent} rounded-full opacity-30`}
              >
                <motion.div
                  className="h-full bg-white/50 rounded-full"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

Sidebar.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.elementType,
    })
  ),
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func,
};

export default Sidebar;
