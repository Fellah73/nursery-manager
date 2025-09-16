import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import {
  Calendar,
  ChefHat,
  Clock,
  Coffee,
  Cookie,
  Droplets,
  IceCream,
  Salad,
  Soup,
  UtensilsCrossed,
  X,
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
    drink: Droplets,
    snack: Cookie,
    starter: Soup,
    main_course: ChefHat,
    side_dish: Salad,
    dessert: IceCream,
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
      light: "bg-gradient-to-br from-orange-300 via-amber-300 to-yellow-300",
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
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.4, type: "spring", damping: 25 }}
          className={`relative rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden ${currentColors.bg} ${currentColors.border} border-2`}
        >
          {/* Header avec gradient coloré selon le type de repas */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className={`${getMealColor(
              mealData.mealType
            )} p-6 text-white relative overflow-hidden`}
          >
            {/* Motif décoratif de fond */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white transform translate-x-8 -translate-y-8"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white transform -translate-x-4 translate-y-4"></div>
            </div>

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg"
                >
                  <MealTypeIcon className="w-8 h-8 text-white" />
                </motion.div>
                <div>
                  <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                    className="text-3xl font-bold mb-1"
                  >
                    {mealData.mealType}
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex items-center gap-4 text-white/80"
                  >
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {mealData.dayOfWeek}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Catégorie {category}</span>
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.button
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                onClick={onClose}
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-white/30 hover:scale-105"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>

          {/* Content - Grid Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="p-6 overflow-y-auto max-h-[60vh]"
          >
            <div className="grid grid-cols-3 gap-6 h-full">
              {/* Colonne 1 & 2: Composants du repas */}
              <div className="col-span-2 space-y-4">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className={`text-xl font-bold ${currentColors.text.primary} mb-4`}
                >
                  Composition du repas
                </motion.h3>

                <div className="grid gap-4">
                  {components.map((component, index) => {
                    const ComponentIcon = mealComponentIcons[component.key];

                    return (
                      <motion.div
                        key={component.key}
                        initial={{ opacity: 0, x: -30, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        className={`${currentColors.card} rounded-xl p-4 border ${currentColors.border} shadow-sm hover:shadow-md transition-all duration-200`}
                      >
                        <div className="flex items-start gap-3">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              duration: 0.3,
                              delay: 0.6 + index * 0.1,
                            }}
                            className={`w-12 h-12 bg-gradient-to-br ${getMealAccent(
                              mealData.mealType
                            )} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}
                          >
                            <ComponentIcon className="w-6 h-6 text-white" />
                          </motion.div>
                          <div className="flex-1">
                            <motion.h4
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.7 + index * 0.1,
                              }}
                              className={`font-semibold text-base ${currentColors.text.primary} mb-1`}
                            >
                              {componentLabels[component.key]}
                            </motion.h4>
                            <motion.p
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.8 + index * 0.1,
                              }}
                              className={`text-sm ${currentColors.text.secondary} leading-relaxed`}
                            >
                              {component.value}
                            </motion.p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Colonne 3: Image du repas */}
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="col-span-1"
              >
                <motion.h3
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className={`text-xl font-bold ${currentColors.text.primary} mb-4`}
                >
                  Aperçu
                </motion.h3>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden shadow-xl"
                >
                  <div className="aspect-square">
                    <img
                      src={`/dashboard/meals/${mealData.mealType.toUpperCase()}.png`}
                      alt={`${mealData.mealType} - ${category}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Overlay avec informations */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end"
                  >
                    <div className="p-4 text-white">
                      <p className="text-sm font-medium opacity-90">
                        Catégorie {category}
                      </p>
                      <p className="text-xs opacity-75">
                        {components.length} composant
                        {components.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Informations nutritionnelles (optionnel) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className={`mt-4 ${currentColors.card} rounded-xl p-4 border ${currentColors.border}`}
                >
                  <h4
                    className={`font-semibold text-sm ${currentColors.text.primary} mb-2`}
                  >
                    Informations
                  </h4>
                  <div className="space-y-1 text-xs">
                    <div
                      className={`flex justify-between ${currentColors.text.secondary}`}
                    >
                      <span>Type de repas:</span>
                      <span className="font-medium">{mealData.mealType}</span>
                    </div>
                    <div
                      className={`flex justify-between ${currentColors.text.secondary}`}
                    >
                      <span>Jour:</span>
                      <span className="font-medium">{mealData.dayOfWeek}</span>
                    </div>
                    <div
                      className={`flex justify-between ${currentColors.text.secondary}`}
                    >
                      <span>Catégorie:</span>
                      <span className="font-medium">{category}</span>
                    </div>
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
