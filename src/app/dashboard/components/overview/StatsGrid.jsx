import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import { overviewColors, statsConfig } from "./overviewStaticData";

const StatsGrid = ({ stats }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statsConfig.map((stat, index) => (
        <motion.div
          key={index}
          whileHover="hover"
          className={`${colors.card} ${colors.cardHover} ${colors.border} border rounded-2xl p-6`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`${colors.text.primary} text-xl tracking-widest font-semibold`}
              >
                {stat.label}
              </p>
              <p
                className={`${
                  colors.statCard[stat.key]
                } text-2xl font-semibold mt-1`}
              >
                {stats[stat.key] || 0}
              </p>
            </div>
            <div
              className={`flex flex-col items-center justify-center gap-y-2 p-1 rounded-xl`}
            >
              <a href={stat.link}>
                <ChevronRightIcon className={`size-7 ${colors.statCard[stat.key]}`} />
              </a>

              <stat.icon
                className={`mt-2 size-6 md:size-9 ${colors.statCard[stat.key]}`}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsGrid;
