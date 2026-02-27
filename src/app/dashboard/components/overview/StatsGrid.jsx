import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import {
  cardVariants,
  overviewColors,
  statsConfig,
} from "./overviewStaticData";

const StatsGrid = ({ stats }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statsConfig.map((stat, index) => {
        const Icon = stat.icon;
        const value = stats[stat.key] || 0;

        return (
          <motion.a
            href={stat.link}
            key={stat.key}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-lg ${
              colors.statCard[stat.gradient]
            }`}
          >
            {/* Background pattern */}
            <div className="absolute -right-4 -top-4 opacity-20">
              <Icon className="w-24 h-24" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold mb-1">{value}</p>
              <p className="text-sm opacity-90">{stat.label}</p>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
};

export default StatsGrid;
