"use client";
import React from "react";
import { motion } from "framer-motion";
import { Heart, Baby, Star } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const DashboardLoading = () => {
  const message = "Chargement en cours...";
  const { theme } = useTheme();
  const colors = {
    light: {
      bg: "bg-gradient-to-br from-pink-50 via-white to-emerald-50",
      overlay: "bg-white/80",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
      },
      spinner: {
        primary: "border-emerald-500",
        secondary: "border-teal-400",
        accent: "border-pink-400",
      },
      dots: {
        emerald: "bg-emerald-500",
        teal: "bg-teal-400",
        pink: "bg-pink-400",
        rose: "bg-rose-400",
      },
      card: "bg-white/90 backdrop-blur-xl border-gray-200",
      shadow: "shadow-xl shadow-emerald-100/50",
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
      overlay: "bg-gray-900/80",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
      },
      spinner: {
        primary: "border-emerald-400",
        secondary: "border-teal-400",
        accent: "border-pink-400",
      },
      dots: {
        emerald: "bg-emerald-400",
        teal: "bg-teal-400",
        pink: "bg-pink-400",
        rose: "bg-rose-400",
      },
      card: "bg-gray-800/90 backdrop-blur-xl border-gray-700",
      shadow: "shadow-2xl shadow-emerald-500/20",
    },
  };

  const currentColors = colors[theme];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const dotVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`fixed inset-0 z-50 flex items-center justify-center ${currentColors.bg}`}
    >
      {/* Background overlay */}
      <div
        className={`absolute inset-0 ${currentColors.overlay} backdrop-blur-sm`}
      />

      {/* Floating decorative elements */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-20 left-20 opacity-20"
      >
        <Heart className={`w-8 h-8 ${currentColors.dots.pink}`} />
      </motion.div>

      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: "1s" }}
        className="absolute top-32 right-32 opacity-20"
      >
        <Baby className={`w-10 h-10 ${currentColors.dots.emerald}`} />
      </motion.div>

      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: "0.5s" }}
        className="absolute bottom-32 left-32 opacity-20"
      >
        <Star className={`w-6 h-6 ${currentColors.dots.teal}`} />
      </motion.div>

      {/* Main loading card */}
      <motion.div
        variants={itemVariants}
        className={`relative p-8 rounded-3xl border ${currentColors.card} ${currentColors.shadow} max-w-md mx-4`}
      >
        {/* Main spinner */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* Outer ring */}
            <motion.div
              variants={spinnerVariants}
              animate="animate"
              className={`w-20 h-20 border-4 ${currentColors.spinner.primary} border-t-transparent rounded-full`}
            />

            {/* Middle ring */}
            <motion.div
              variants={spinnerVariants}
              animate="animate"
              style={{
                animationDirection: "reverse",
                animationDuration: "1.5s",
              }}
              className={`absolute top-2 left-2 w-16 h-16 border-3 ${currentColors.spinner.secondary} border-r-transparent rounded-full`}
            />

            {/* Inner ring */}
            <motion.div
              variants={spinnerVariants}
              animate="animate"
              style={{ animationDuration: "0.8s" }}
              className={`absolute top-4 left-4 w-12 h-12 border-2 ${currentColors.spinner.accent} border-b-transparent rounded-full`}
            />

            {/* Center icon */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Baby className={`w-8 h-8 ${currentColors.text.primary}`} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Loading dots */}
        <div className="flex justify-center space-x-2 mb-6">
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              variants={dotVariants}
              animate="animate"
              style={{ animationDelay: `${index * 0.1}s` }}
              className={`w-2 h-2 rounded-full ${
                index % 4 === 0
                  ? currentColors.dots.emerald
                  : index % 4 === 1
                  ? currentColors.dots.teal
                  : index % 4 === 2
                  ? currentColors.dots.pink
                  : currentColors.dots.rose
              }`}
            />
          ))}
        </div>

        {/* Loading text */}
        <motion.div variants={itemVariants} className="text-center">
          <h3
            className={`text-xl font-semibold mb-2 ${currentColors.text.primary}`}
          >
            Chargement du Dashboard
          </h3>
          <p className={`text-sm ${currentColors.text.secondary}`}>{message}</p>
        </motion.div>

        {/* Progress bar */}
        <motion.div variants={itemVariants} className="mt-6">
          <div
            className={`w-full h-2 ${
              theme === "dark" ? "bg-gray-700" : "bg-gray-200"
            } rounded-full overflow-hidden`}
          >
            <motion.div
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`h-full w-1/3 bg-gradient-to-r ${
                theme === "dark"
                  ? "from-emerald-400 via-teal-400 to-pink-400"
                  : "from-emerald-500 via-teal-500 to-pink-500"
              } rounded-full`}
            />
          </div>
        </motion.div>

        {/* Sparkle effects */}
        {[...Array(6)].map((_, index) => (
          <motion.div
            key={index}
            className={`absolute w-1 h-1 ${currentColors.dots.emerald} rounded-full`}
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Bottom decorative wave */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-16"
        >
          <motion.path
            d="M0,60 C150,100 350,0 600,60 C850,120 1050,20 1200,60 L1200,120 L0,120 Z"
            fill={
              theme === "dark"
                ? "rgba(16, 185, 129, 0.1)"
                : "rgba(16, 185, 129, 0.2)"
            }
            animate={{
              d: [
                "M0,60 C150,100 350,0 600,60 C850,120 1050,20 1200,60 L1200,120 L0,120 Z",
                "M0,80 C150,120 350,20 600,80 C850,140 1050,40 1200,80 L1200,120 L0,120 Z",
                "M0,60 C150,100 350,0 600,60 C850,120 1050,20 1200,60 L1200,120 L0,120 Z",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default DashboardLoading;
