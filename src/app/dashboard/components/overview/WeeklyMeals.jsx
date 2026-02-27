import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Coffee, Cookie, Utensils } from "lucide-react";
import { cardVariants, overviewColors } from "./overviewStaticData";

const DAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi"];

const WeeklyMeals = ({ meals }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];

  const mealTypes = [
    { key: "Breakfast", icon: Coffee, label: "Petit-déj", color: "amber" },
    { key: "Lunch", icon: Utensils, label: "Déjeuner", color: "emerald" },
    { key: "Gouter", icon: Cookie, label: "Goûter", color: "pink" },
  ];

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={`rounded-3xl p-6 ${colors.card} ${colors.cardHover}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 rounded-2xl bg-gradient-to-br from-lime-500 to-green-600`}>
          <Utensils className="w-6 h-6 text-white" />
        </div>
        <h3 className={`text-xl font-bold ${colors.text.primary}`}>
          Repas de la Semaine
        </h3>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className={`text-left pb-3 ${colors.text.secondary} text-sm font-semibold`}>
                Jour
              </th>
              {mealTypes.map((meal) => {
                const Icon = meal.icon;
                return (
                  <th key={meal.key} className="pb-3">
                    <div className="flex items-center justify-center gap-1">
                      <Icon className={`w-4 h-4 text-${meal.color}-500`} />
                      <span className={`text-xs ${colors.text.secondary}`}>
                        {meal.label}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, dayIndex) => {
              const dayMeals = meals[day] || {};
              return (
                <tr key={day} className={`${theme === "dark" ? "border-gray-700" : "border-gray-200"} border-t`}>
                  <td className={`py-3 pr-4 font-medium ${colors.text.primary}`}>
                    {day}
                  </td>
                  {mealTypes.map((meal) => {
                    const hasMeal = dayMeals[meal.key];
                    return (
                      <td key={meal.key} className="py-3 text-center">
                        {hasMeal ? (
                          <span
                            className={`inline-block w-3 h-3 rounded-full bg-${meal.color}-500`}
                          />
                        ) : (
                          <span
                            className={`inline-block w-3 h-3 rounded-full ${
                              theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t flex items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className={`text-xs ${colors.text.secondary}`}>Programmé</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${theme === "dark" ? "bg-gray-700" : "bg-gray-200"}`} />
          <span className={`text-xs ${colors.text.secondary}`}>Non programmé</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeeklyMeals;
