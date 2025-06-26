import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Baby, Calendar, CalendarRange, Users } from "lucide-react";
import { useState } from "react";

const AgeDistributionCard = ({ childrenData }) => {
  const { theme } = useTheme();
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const enfantsData = {
    total: childrenData?.totalChildren || 1,
    categories: {
      petite: {
        label: "Petite Section",
        count: childrenData?.byAgeGroup?.["2-3"] || 1,
        age: "2-3 ans",
        icon: Baby,
      },
      moyenne: {
        label: "Moyenne Section",
        count: childrenData?.byAgeGroup?.["4-5"] || 1,
        age: "4-5 ans",
        icon: Users,
      },
      grande: {
        label: "Grande Section",
        count: childrenData?.byAgeGroup?.["6+"] || 0,
        age: "5-6 ans",
        icon: Calendar,
      },
    },
  };

  const colors = {
    light: {
      bg: "bg-pink-50",
      card: "bg-pink-100 backdrop-blur-xl",
      border: "border-pink-300",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      hover: "hover:shadow-xl hover:shadow-emerald-100/50",
      gradient: {
        primary: "from-emerald-500 to-teal-500",
        secondary: "from-gray-100 to-gray-200",
      },
      progressBg: "bg-gray-200/50",
      categoryBg: "bg-gradient-to-r from-gray-50/80 to-slate-50/80",
      categoryBorder: "border-gray-200/50",
    },
    dark: {
      bg: "bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900",
      card: "bg-gray-800/95 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
      },
      hover: "hover:shadow-xl hover:shadow-emerald-900/50",
      gradient: {
        primary: "from-emerald-500 to-teal-500",
        secondary: "from-gray-700 to-gray-800",
      },
      progressBg: "bg-gray-700/50",
      categoryBg: "bg-gradient-to-r from-gray-800/50 to-slate-800/50",
      categoryBorder: "border-gray-600/30",
    },
  };

  const currentColors = colors[theme];

  const gradients = [
    {
      bg: "from-blue-500 to-cyan-500",
      light: "from-blue-400 to-cyan-400",
      glow: "shadow-blue-500/30",
      accent: theme === "dark" ? "text-blue-300" : "text-blue-600",
    },
    {
      bg: "from-emerald-500 to-teal-500",
      light: "from-emerald-400 to-teal-400",
      glow: "shadow-emerald-500/30",
      accent: theme === "dark" ? "text-emerald-300" : "text-emerald-600",
    },
    {
      bg: "from-orange-500 to-amber-500",
      light: "from-orange-400 to-amber-400",
      glow: "shadow-orange-500/30",
      accent: theme === "dark" ? "text-orange-300" : "text-orange-600",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`
        ${currentColors.card} ${currentColors.border} border-2
        rounded-3xl p-6 sm:p-8 shadow-xl ${currentColors.hover}
        transition-all duration-500 ease-in-out relative overflow-hidden
      `}
    >
      {/* Effet de brillance animé */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent 
                   transform -skew-x-12 opacity-0 hover:opacity-100"
        animate={{ x: ["-100%", "200%"] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="relative z-10">
        {/* Header avec icône et emoji animé */}
        <div className="flex items-center justify-between mb-6">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -5 }}
            className={`
              w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${currentColors.gradient.primary}
              flex items-center justify-center shadow-lg relative order-last
            `}
          >
            <Baby className="w-7 h-7 sm:size-10 text-white" />

            {/* Particules animées */}
            <motion.div
              className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.3,
              }}
            />
            <motion.div
              className="absolute bottom-1 left-1 w-1.5 h-1.5 bg-white/70 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.8,
              }}
            />
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-3xl sm:text-4xl"
          >
            <CalendarRange className={`size-8 lg:size-12 text-emerald-400`} />
          </motion.div>
        </div>

        {/* Statistiques des catégories */}
        <div className="space-y-4 mb-8">
          {Object.entries(enfantsData.categories).map(
            ([key, category], index) => {
              const gradient = gradients[index];
              const CategoryIcon = category.icon;
              const isHovered = hoveredCategory === key;

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  onMouseEnter={() => setHoveredCategory(key)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className={`
                    group p-4 rounded-2xl ${currentColors.categoryBg} 
                    border-2 ${currentColors.categoryBorder} backdrop-blur-sm
                    transition-all duration-300 cursor-pointer
                    ${isHovered ? gradient.glow + " shadow-lg" : ""}
                  `}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className={`
                          w-10 h-10 rounded-xl bg-gradient-to-r ${gradient.bg}
                          flex items-center justify-center shadow-lg
                        `}
                      >
                        <CategoryIcon className="w-5 h-5 text-white" />
                      </motion.div>
                      <div>
                        <span
                          className={`font-semibold text-lg ${currentColors.text.primary}`}
                        >
                          {category.label}
                        </span>
                        <p
                          className={`text-sm ${currentColors.text.secondary}`}
                        >
                          {category.age}
                        </p>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-right"
                    >
                      <span className={`text-2xl font-bold ${gradient.accent}`}>
                        {category.count}
                      </span>
                      <p className={`text-sm ${currentColors.text.secondary}`}>
                        {Math.round((category.count / enfantsData.total) * 100)}
                        %
                      </p>
                    </motion.div>
                  </div>

                  {/* Barre de progression */}
                  <div
                    className={`h-3 ${currentColors.progressBg} rounded-full overflow-hidden backdrop-blur-sm`}
                  >
                    <motion.div
                      className={`h-full bg-gradient-to-r ${
                        gradient.light
                      } rounded-full 
                        ${
                          isHovered ? "shadow-lg " + gradient.glow : ""
                        } transition-all duration-300`}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(category.count / enfantsData.total) * 100}%`,
                      }}
                      transition={{ duration: 1.2, delay: 0.6 + index * 0.2 }}
                    ></motion.div>
                  </div>
                </motion.div>
              );
            }
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AgeDistributionCard;
