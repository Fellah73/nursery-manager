import { motion } from "framer-motion";
import { Clock, Coffee, Utensils } from "lucide-react";
import { GiCakeSlice } from "react-icons/gi";
import {
  componentLabels,
  mealComponentIcons,
} from "../dashboard/meals/components/mealsStaticData";
import { mealTypeConfig } from "./landingStaticData";

const mealTypeIcons = {
  Breakfast: Coffee,
  Lunch: Utensils,
  Gouter: GiCakeSlice,
};

const getMealComponents = (meal) => {
  if (meal.mealType === "Breakfast" || meal.mealType === "Gouter") {
    return [
      { key: "drink", value: meal.drink },
      { key: "snack", value: meal.snack },
    ].filter((c) => c.value);
  } else if (meal.mealType === "Lunch") {
    return [
      { key: "starter", value: meal.starter },
      { key: "main_course", value: meal.main_course },
      { key: "side_dish", value: meal.side_dish },
      { key: "dessert", value: meal.dessert },
      { key: "drink", value: meal.drink },
    ].filter((c) => c.value);
  }
  return [];
};

const MealCard = ({ meal, reverse = false, index = 0 }) => {
  const config = mealTypeConfig[meal.mealType];
  const MealIcon = mealTypeIcons[meal.mealType];
  const components = getMealComponents(meal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`w-3xl ${
        meal.mealType != "Lunch" && "h-[500px]"
      } flex flex-col lg:flex-row ${
        reverse ? "lg:flex-row-reverse rotate-1" : "-rotate-1"
      } items-stretch gap-0 rounded-3xl overflow-hidden shadow-xl border ${
        config.borderLight
      }`}
      style={{ background: "white" }}
    >
      {/* Image Side */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className="relative lg:w-[60%] min-h-[280px] overflow-hidden"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${config.bgLight}`}
        />
        <img
          src={meal.image}
          alt={meal.mealType}
          className="relative z-10 w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </motion.div>

      {/* Content Side */}
      <div className="lg:w-[55%] p-8 flex flex-col justify-between gap-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
              transition={{ duration: 0.4 }}
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${config.colorLight} flex items-center justify-center shadow-lg`}
            >
              <MealIcon className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h3 className="text-2xl tracking-wide font-black text-gray-800">
                {meal.mealType}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Clock className={`size-5 ${config.textAccent}`} />
                <span
                  className={`text-base font-semibold ${config.textAccent}`}
                >
                  {config.time}
                </span>
              </div>
            </div>
          </div>
          <p className="text-gray-500 text-base font-semibold tracking-wide leading-relaxed">
            {meal.description}
          </p>
        </div>

        {/* Components */}
        <div className="space-y-2.5">
          <p className="text-sm font-bold uppercase tracking-widest text-gray-800">
            Meal composition
          </p>
          <div className="grid grid-cols-1 gap-2">
            {components.map((component, i) => {
              const ComponentIcon = mealComponentIcons[component.key];
              return (
                <motion.div
                  key={component.key}
                  initial={{ opacity: 0, x: reverse ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ x: reverse ? -4 : 4 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r ${config.bgLight} border ${config.borderLight}`}
                >
                  <div
                    className={`size-10 rounded-xl bg-gradient-to-br ${config.colorLight} flex items-center justify-center shadow-sm flex-shrink-0`}
                  >
                    <ComponentIcon className="size-5 text-white" />
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`text-base font-bold ${config.textAccent} flex-shrink-0`}
                    >
                      {componentLabels[component.key]}
                    </span>
                    <span className="text-gray-400 text-base">•</span>
                    <span className="text-gray-600 text-base truncate">
                      {component.value}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-3 gap-3 pt-4 border-t-2 ${config.borderLight}`}
        >
          {meal.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.07 }}
              className="text-center"
            >
              <div className={`text-lg font-black ${config.textAccent}`}>
                {stat.value}
              </div>
              <div className="text-base text-gray-600 font-medium mt-0.5">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default MealCard;
