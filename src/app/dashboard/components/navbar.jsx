"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { sections } from "@/data/staticData";
import { motion } from "framer-motion";
import { useState } from "react";

const NurseryNavbar = ({ activeSection, setActiveSection }) => {
  const { theme } = useTheme(); // Vous pouvez connecter ceci à votre contexte de thème

  const colors = {
    light: {
      bg: "bg-pink-50",
      card: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      navbar: "bg-white border-gray-200",
      hover: "hover:bg-gray-300",
    },
    dark: {
      bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
      card: "bg-gray-800",
      border: "border-gray-200",
      text: {
        primary: "text-gray-200",
        secondary: "text-black",
        accent: "text-emerald-400",
      },
      navbar: "bg-gray-800  border-gray-600",
      hover: "hover:bg-gray-300/80",
    },
  };

  const sectionColors = {
    emerald: {
      light: {
        bg: "from-emerald-500 to-teal-500",
        hover: "from-emerald-600 to-teal-600",
        text: "text-emerald-600",
        border: "border-emerald-200",
        bgLight: "bg-emerald-50",
      },
      dark: {
        bg: "from-emerald-400 to-teal-400",
        hover: "from-emerald-500 to-teal-500",
        text: "text-emerald-600",
        border: "border-emerald-400",
        bgLight: "bg-emerald-900",
      },
    },
    orange: {
      light: {
        bg: "from-orange-500 to-amber-500",
        hover: "from-orange-600 to-amber-600",
        text: "text-orange-700",
        border: "border-orange-200",
        bgLight: "bg-orange-50",
      },
      dark: {
        bg: "from-orange-500 to-amber-500",
        hover: "from-orange-500 to-amber-500",
        text: "text-orange-600",
        border: "border-orange-600",
        bgLight: "bg-orange-100",
      },
    },
    purple: {
      light: {
        bg: "from-purple-500 to-pink-500",
        hover: "from-purple-600 to-pink-600",
        text: "text-purple-600",
        border: "border-purple-200",
        bgLight: "bg-purple-50",
      },
      dark: {
        bg: "from-purple-600 to-pink-600",
        hover: "from-purple-500 to-pink-500",
        text: "text-purple-200",
        border: "border-purple-600",
        bgLight: "bg-purple-900",
      },
    },
  };

  const currentColors = colors[theme];

  return (
    <div className={`w-full`}>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`
          rounded-2xl
          p-2 max-w-sm md:max-w-5xl lg:max-w-6xl mx-auto
          transition-all duration-500 ease-in-out
        `}
      >
        <div className="flex items-center justify-center gap-4">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            const sectionColor = sectionColors[section.color][theme];

            return (
              <motion.a
                href={section.href}
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveSection(section.id)}
                className={`
                  relative px-6 py-4 rounded-2xl w-96 h-24
                  transition-all duration-300 ease-in-out
                  ${
                    isActive
                      ? `${sectionColor.bgLight} ${sectionColor.border} border-2 shadow-lg`
                      : `${sectionColor.bgLight} ${currentColors.hover} ${currentColors.border} border`
                  }
                  group overflow-hidden
                `}
              >
                {/* Background gradient animé pour la section active */}
                {isActive && (
                  <motion.div
                    layoutId="activeBackground"
                    className={`
                      absolute inset-0 bg-gradient-to-r ${sectionColor.bg}
                      opacity-10 rounded-2xl
                    `}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                <div className="relative z-10 flex flex-row gap-x-8 items-center justify-center space-x-3">
                  {/* Icône avec animation */}
                  <motion.div
                    className={`
                      relative p-2 rounded-xl
                      ${
                        isActive
                          ? `bg-gradient-to-r ${sectionColor.bg}`
                          : `bg-gradient-to-r  from-gray-100 to-gray-200"
                       }`
                      }
                      shadow-lg group-hover:shadow-xl
                      transition-all duration-300
                    `}
                    whileHover={{ rotate: isActive ? [0, -5, 5, 0] : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon
                      className={`
                        size-8 md:size-6 lg:size-10 
                        ${
                          isActive ? "text-white" : currentColors.text.secondary
                        }
                        transition-colors duration-300
                      `}
                    />

                    {/* Badge de notification */}
                    {section.count > 0 && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 
                                  bg-gradient-to-r from-pink-500 to-red-500 
                                  rounded-full flex items-center justify-center
                                  text-xs text-white font-bold shadow-lg"
                      >
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {section.count}
                        </motion.span>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Titre et description */}
                  <div className="text-left hidden md:block">
                    <motion.h3
                      className={`
                        text-lg font-bold tracking-wide
                        ${
                          isActive
                            ? sectionColor.text
                            : activeSection === 2
                            ? "text-orange-700"
                            : currentColors.text.secondary
                        }
                        transition-colors duration-300
                      `}
                      animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {section.label}
                    </motion.h3>
                    <motion.p
                      className={`
                        text-base font-medium tracking-wider
                        ${currentColors.text.secondary}
                        transition-colors duration-300
                      `}
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: isActive ? 1 : 0.7 }}
                    >
                      {section.description}
                    </motion.p>
                  </div>
                </div>

                {/* Effet de brillance */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent 
                       transform -skew-x-12 opacity-0 group-hover:opacity-100"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.a>
            );
          })}
        </div>

        {/* Indicateur de section active en bas */}
        <motion.div
          className="relative mt-3 h-2 bg-white rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className={`
              h-full rounded-full
              bg-gradient-to-r ${
                sectionColors[
                  sections.find((s) => s.id === activeSection)?.color ||
                    "emerald"
                ][theme].bg
              }
            `}
            initial={{ width: 0, x: 0 }}
            animate={{
              width: "33.333%",
              x: `${sections.findIndex((s) => s.id === activeSection) * 100}%`,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.nav>
    </div>
  );
};

export default NurseryNavbar;
