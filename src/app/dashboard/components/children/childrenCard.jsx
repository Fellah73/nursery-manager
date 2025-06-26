import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { CgBoy, CgGirl } from "react-icons/cg";
import { FaChildren } from "react-icons/fa6";

const EnhancedChildrenCard = ({ childrensData }) => {
  const { theme } = useTheme();
  const percentageGarcons = Math.round(
    (childrensData.byGender.boysCount /
      (childrensData.totalChildren !== 0 ? childrensData.totalChildren : 1)) *
      100
  );

  const percentageFilles = Math.round(
    (childrensData.byGender.girlsCount /
      (childrensData.totalChildren !== 0 ? childrensData.totalChildren : 1)) *
      100
  );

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
      sections: {
        boys: {
          bg: "bg-gradient-to-r from-blue-50/80 to-cyan-50/80 backdrop-blur-sm",
          border: "border-blue-200/50",
          icon: "from-blue-500 to-cyan-500",
          text: "text-blue-600",
          badge: "bg-blue-100/80",
        },
        girls: {
          bg: "bg-gradient-to-r from-pink-50/80 to-rose-50/80 backdrop-blur-sm",
          border: "border-pink-200/50",
          icon: "from-pink-400 to-rose-400",
          text: "text-pink-600",
          badge: "bg-pink-100/80",
        },
      },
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
      sections: {
        boys: {
          bg: "bg-gradient-to-r from-blue-900/40 to-cyan-900/40 backdrop-blur-sm",
          border: "border-blue-400/30",
          icon: "from-blue-400 to-cyan-400",
          text: "text-blue-300",
          badge: "bg-blue-900/60",
        },
        girls: {
          bg: "bg-gradient-to-r from-pink-900/40 to-rose-900/40 backdrop-blur-sm",
          border: "border-pink-400/30",
          icon: "from-pink-400 to-rose-400",
          text: "text-pink-300",
          badge: "bg-pink-900/60",
        },
      },
    },
  };

  const currentColors = colors[theme];

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`
        ${currentColors.card} ${currentColors.border} border-2
        w-full rounded-3xl p-4 sm:p-6 shadow-xl ${currentColors.hover}
        transition-all duration-500 ease-in-out relative overflow-hidden mx-auto
      `}
    >
      {/* Effet de brillance animé */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent 
                   transform -skew-x-12 opacity-0 hover:opacity-100"
        animate={{ x: ["-100%", "200%"] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10">
        {/* Header avec icône et statistiques principales */}
        <div className="flex items-center justify-between mb-6">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className={`
              w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${currentColors.gradient.primary}
              flex items-center justify-center shadow-lg
            `}
          >
            <FaChildren className="size-8 md:size-10 text-white" />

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
                delay: 0.5,
              }}
            />
          </motion.div>

          <div className="text-center">
            <motion.h2
              className={`text-4xl sm:text-5xl font-bold ${theme === "dark" ? "text-emerald-300" : "text-emerald-500"} mb-2`}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {childrensData.totalChildren}
            </motion.h2>
            <p
              className={`text-base sm:text-lg font-medium  tracking-widest ${theme === "dark" ? "text-emerald-300" : "text-emerald-500"}`}
            >
              Enfants inscrits
            </p>
          </div>
        </div>

        {/* Section Garçons */}
        <motion.div
          className={`mb-6 p-4 rounded-2xl ${currentColors.sections.boys.bg} border-2 ${currentColors.sections.boys.border}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex flex-row items-center justify-between">
            {/* Stats à gauche */}
            <div
              className={`flex flex-col items-start space-y-3 ${
                theme === "dark" ? "order-last" : "order-1"
              }`}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`w-10 h-10 rounded-full bg-gradient-to-r ${
                    currentColors.sections.boys.icon
                  } 
                    flex items-center justify-center shadow-lg ${
                      theme === "dark" ? "order-last" : "order-1"
                    }`}
                >
                  <CgBoy className="size-8 text-white" />
                </motion.div>
                <span
                  className={`font-semibold text-base sm:text-lg ${
                    currentColors.text.secondary
                  } ${theme === "dark" ? "order-1" : "order-last"}`}
                >
                  Garçons
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <motion.span
                  className={`text-3xl sm:text-4xl font-bold ${currentColors.sections.boys.text}`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  {childrensData.byGender.boysCount}
                </motion.span>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className={`${currentColors.sections.boys.badge} rounded-full px-2 py-1 backdrop-blur-sm`}
                >
                  <span
                    className={`text-sm font-semibold ${currentColors.sections.boys.text}`}
                  >
                    {percentageGarcons}%
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Image à droite */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              className={`size-24 sm:size-32 rounded-full border-4 border-white/50 backdrop-blur-sm ${
                theme === "dark" ? "order-1" : "order-last"
              }`}
            >
              <img
                src="/dashboard/overview/male.png"
                alt="Garçons"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Section Filles */}
        <motion.div
          className={`p-4 rounded-2xl ${currentColors.sections.girls.bg} border-2 ${currentColors.sections.girls.border}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex flex-row items-center justify-between">
            {/* Image à gauche */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              className={`size-24 sm:size-32 rounded-full border-4 border-white/50 backdrop-blur-sm ${
                theme === "dark" ? "order-last" : "order-1"
              }`}
            >
              <img
                src="/dashboard/overview/female.png"
                alt="Filles"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>

            {/* Stats à droite */}
            <div
              className={`flex flex-col items-end space-y-3 ${
                theme === "dark" ? "order-1" : "order-last"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`font-semibold text-base sm:text-lg ${
                    currentColors.text.secondary
                  } ${theme === "dark" ? "order-last" : "order-1"}`}
                >
                  Filles
                </span>
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`w-10 h-10 rounded-full bg-gradient-to-r ${
                    currentColors.sections.girls.icon
                  }
                    flex items-center justify-center shadow-lg ${
                      theme === "dark" ? "order-1" : "order-last"
                    }`}
                >
                  <CgGirl className="size-8 text-white" />
                </motion.div>
              </div>

              <div className="flex items-baseline gap-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className={`${currentColors.sections.girls.badge} rounded-full px-2 py-1 backdrop-blur-sm`}
                >
                  <span
                    className={`text-sm font-semibold ${currentColors.sections.girls.text}`}
                  >
                    {percentageFilles}%
                  </span>
                </motion.div>
                <motion.span
                  className={`text-3xl sm:text-4xl font-bold ${currentColors.sections.girls.text}`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  {childrensData.byGender.girlsCount}
                </motion.span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EnhancedChildrenCard;
