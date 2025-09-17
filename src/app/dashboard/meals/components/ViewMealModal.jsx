import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import {
  Baby,
  Beaker,
  Calendar,
  ChefHat,
  Coffee,
  Cookie,
  IceCreamBowl,
  Salad,
  Soup,
  UtensilsCrossed,
  X
} from "lucide-react";

const ViewMealModal = ({
  isOpen,
  onClose,
  currentColors,
  mealData,
  category,
}) => {
  const { theme } = useTheme();

  // Icônes pour les types de repas
  const mealTypeIcons = {
    Breakfast: Coffee,
    Lunch: UtensilsCrossed,
    Gouter: Cookie,
  };

  // Icônes pour les composants du repas
  const mealComponentIcons = {
    drink: Beaker,
    snack: Cookie,
    starter: Soup,
    main_course: ChefHat,
    side_dish: Salad,
    dessert: IceCreamBowl,
  };

  // Labels français pour les composants
  const componentLabels = {
    drink: "Boisson",
    snack: "Collation",
    starter: "Entrée",
    main_course: "Plat principal",
    side_dish: "Accompagnement",
    dessert: "Dessert",
  };

  // Couleurs pour les types de repas
  const mealColors = {
    Breakfast: {
      light: "bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400",
      dark: "bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500",
      accent: "from-orange-500 to-amber-600",
    },
    Lunch: {
      light: "bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400",
      dark: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500",
      accent: "from-cyan-500 to-emerald-600",
    },
    Gouter: {
      light: "bg-gradient-to-br from-violet-400 via-purple-400 to-pink-400",
      dark: "bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500",
      accent: "from-violet-500 to-pink-600",
    },
  };

  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
  };

  const getMealAccent = (mealType) => {
    return mealColors[mealType]?.accent || "from-gray-500 to-gray-600";
  };

  // Obtenir les composants du repas selon le type
  const getMealComponents = (meal) => {
    if (meal.mealType === "Breakfast" || meal.mealType === "Gouter") {
      return [
        { key: "drink", value: meal.drink },
        { key: "snack", value: meal.snack },
      ].filter((component) => component.value);
    } else if (meal.mealType === "Lunch") {
      return [
        { key: "starter", value: meal.starter },
        { key: "main_course", value: meal.main_course },
        { key: "side_dish", value: meal.side_dish },
        { key: "dessert", value: meal.dessert },
        { key: "drink", value: meal.drink },
      ].filter((component) => component.value);
    }
    return [];
  };

  const MealTypeIcon = mealData ? mealTypeIcons[mealData.mealType] : Coffee;
  const components = mealData ? getMealComponents(mealData) : [];

  if (!isOpen || !mealData) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="flex items-center justify-center min-h-screen p-4">
        {" "}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.4, type: "spring", damping: 25 }}
          className={`relative rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden ${currentColors.bg} ${currentColors.border} border-2`}
        >
          {/* Close Button - Top Right Absolute */}
          <motion.button
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            onClick={onClose}
            className="absolute top-4 right-6 z-10 w-10 h-10 bg-black/20 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-black/30 hover:scale-105 text-white"
          >
            <X className="size-6" />
          </motion.button>{" "}
          {/* Content - Grid Layout avec scroll */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="h-full max-h-[90vh] overflow-y-auto overflow-x-hidden"
          >
            <div className="grid grid-cols-6 gap-6 min-h-full">
              {/* Colonnes 1 & 2: Header et Composants du repas */}
              <div className="px-6 py-8 col-span-3 flex flex-col space-y-6">
                {/* Header intégré */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="flex items-center gap-4"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className={`w-16 h-16 ${getMealColor(
                      mealData.mealType
                    )} rounded-2xl flex items-center justify-center shadow-lg`}
                  >
                    <MealTypeIcon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <motion.h2
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className={`text-3xl font-bold tracking-wider ${currentColors.text.primary} mb-1`}
                    >
                      {mealData.mealType}
                    </motion.h2>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                      className={`flex items-center gap-4 ${currentColors.text.secondary}`}
                    >
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm tracking-wide font-medium">
                          {mealData.dayOfWeek}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Baby className="size-5" />
                        <span className="text-sm tracking-wide">Catégorie {category}</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>{" "}
                {/* Composants du repas */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex-1 min-h-0"
                >
                  <h3
                    className={`text-xl font-bold ${currentColors.text.primary} mb-4`}
                  >
                    Composition du repas
                  </h3>

                  <div className="space-y-4 pb-4">
                    {components.map((component, index) => {
                      const ComponentIcon = mealComponentIcons[component.key];

                      return (
                        <motion.div
                          key={component.key}
                          initial={{ opacity: 0, x: -30, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.4 + index * 0.1,
                          }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          className={`${currentColors.card} rounded-2xl p-5 border ${currentColors.border} shadow-sm hover:shadow-lg transition-all duration-300`}
                        >
                          <div className="flex items-start gap-4">
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.5 + index * 0.1,
                              }}
                              className={`relative`}
                            >
                              <div
                                className={`w-14 h-14 ${getMealColor(
                                  mealData.mealType
                                )} rounded-2xl flex items-center justify-center shadow-lg`}
                              >
                                <ComponentIcon className="w-7 h-7 text-white" />
                              </div>
                              <div
                                className={`absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-br ${getMealAccent(
                                  mealData.mealType
                                )} rounded-full flex items-center justify-center shadow-md`}
                              >
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              </div>
                            </motion.div>
                            <div className="flex-1">
                              <motion.h4
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                  duration: 0.3,
                                  delay: 0.6 + index * 0.1,
                                }}
                                className={`font-bold text-lg ${currentColors.text.primary} mb-2`}
                              >
                                {componentLabels[component.key]}
                              </motion.h4>
                              <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.3,
                                  delay: 0.7 + index * 0.1,
                                }}
                                className={`text-base ${currentColors.text.secondary} leading-relaxed`}
                              >
                                {component.value}
                              </motion.p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>{" "}
              {/* Colonne 3: Image du repas - Full Height */}
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="col-span-3 min-h-[600px]"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden shadow-2xl h-full min-h-[600px]"
                >
                  <div className="h-full">
                    <img
                      src={`/dashboard/meals/${mealData.mealType.toUpperCase()}.png`}
                      alt={`${mealData.mealType} - ${category}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ViewMealModal;
