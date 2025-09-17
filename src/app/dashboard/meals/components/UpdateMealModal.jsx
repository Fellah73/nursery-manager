import { useTheme } from "@/contexts/ThemeContext";
import { mealColors, suggestions } from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Beaker,
  Calendar,
  Check,
  ChefHat,
  Coffee,
  Cookie,
  IceCreamBowl,
  Lightbulb,
  RefreshCw,
  Salad,
  Save,
  Soup,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const UpdateMealModal = ({
  isOpen,
  onClose,
  onSave,
  currentColors,
  mealData,
  category,
  type,
}) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState({});

  const mealTypeIcons = {
    Breakfast: Coffee,
    Lunch: UtensilsCrossed,
    Gouter: Cookie,
  };

  const mealComponentIcons = {
    drink: Beaker,
    snack: Cookie,
    starter: Soup,
    main_course: ChefHat,
    side_dish: Salad,
    dessert: IceCreamBowl,
  };

  const componentLabels = {
    drink: "Boisson",
    snack: "Collation",
    starter: "Entrée",
    main_course: "Plat principal",
    side_dish: "Accompagnement",
    dessert: "Dessert",
  };


  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
  };

  const getMealAccent = (mealType) => {
    return mealColors[mealType]?.accent || "from-gray-500 to-gray-600";
  };

  const getMealComponents = (meal) => {
    if (!meal) return [];

    if (meal.mealType === "Breakfast" || meal.mealType === "Gouter") {
      return [
        { key: "drink", value: meal.drink || "" },
        { key: "snack", value: meal.snack || "" },
      ];
    } else if (meal.mealType === "Lunch") {
      return [
        { key: "starter", value: meal.starter || "" },
        { key: "main_course", value: meal.main_course || "" },
        { key: "side_dish", value: meal.side_dish || "" },
        { key: "dessert", value: meal.dessert || "" },
        { key: "drink", value: meal.drink || "" },
      ];
    }
    return [];
  };

  useEffect(() => {
    if (mealData && isOpen) {
      const components = getMealComponents(mealData);
      const initialData = {};
      components.forEach((component) => {
        initialData[component.key] = component.value;
      });
      setFormData(initialData);
    }
  }, [mealData, isOpen]);

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSuggestionClick = (key, suggestion) => {
    handleInputChange(key, suggestion);
    setShowSuggestions((prev) => ({
      ...prev,
      [key]: false,
    }));
  };

  const toggleSuggestions = (key) => {
    setShowSuggestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedMeal = {
        ...mealData,
        ...formData,
      };

      await onSave(updatedMeal);

      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 1500);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setSaving(false);
    }
  };

  const MealTypeIcon = mealData ? mealTypeIcons[mealData.mealType] : Coffee;
  const components = mealData ? getMealComponents(mealData) : [];

  if (!isOpen || !mealData) return null;

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden">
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
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.4, type: "spring", damping: 25 }}
          className={`relative rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden ${currentColors.bg} ${currentColors.border} border-2`}
        >
          {/* Animation de succès overlay */}
          <AnimatePresence>
            {saveSuccess && (
              <motion.div
                className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm z-20 flex items-center justify-center rounded-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="bg-white/10 rounded-full p-8"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.2,
                    duration: 1.2,
                    type: "spring",
                    damping: 15,
                  }}
                >
                  <Check
                    className="w-16 h-16 text-emerald-400"
                    strokeWidth={3}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Save Button - Absolute positioned over image */}
          <motion.button
            onClick={handleSave}
            disabled={saving || saveSuccess}
            className="absolute top-4 right-20 z-10 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 shadow-lg backdrop-blur-sm"
            whileHover={{ scale: saving || saveSuccess ? 1 : 1.02 }}
            whileTap={{ scale: saving || saveSuccess ? 1 : 0.98 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {saving ? (
                <motion.div
                  key="saving"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </motion.div>
                  Sauvegarde...
                </motion.div>
              ) : (
                <motion.div
                  key="save"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Sauvegarder
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Close Button - Absolute positioned over image */}
          <motion.button
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            onClick={onClose}
            className="absolute top-4 right-6 z-10 w-10 h-10 bg-black/20 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-black/30 hover:scale-105 text-white shadow-lg"
          >
            <X className="size-6" />
          </motion.button>

          {/* Content - Grid Layout avec scroll */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="h-full max-h-[90vh] overflow-y-auto overflow-x-hidden"
          >
            <div className="grid grid-cols-6 gap-6 min-h-full">
              {/* Colonnes 1-3: Header et Formulaire d'édition */}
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
                      {type} {mealData.mealType}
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
                        <span className="text-sm tracking-wide">
                          Catégorie {category}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Formulaire d'édition */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex-1 min-h-0"
                >
                  <h3
                    className={`text-xl font-bold ${currentColors.text.primary} mb-4`}
                  >
                    {type} la composition du repas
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
                              className="relative flex-shrink-0"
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

                            <div className="flex-1 space-y-3">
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

                              <div className="space-y-2">
                                <div className="flex gap-2">
                                  <motion.input
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      duration: 0.3,
                                      delay: 0.7 + index * 0.1,
                                    }}
                                    type="text"
                                    value={formData[component.key] || ""}
                                    onChange={(e) =>
                                      handleInputChange(
                                        component.key,
                                        e.target.value
                                      )
                                    }
                                    placeholder={`Saisir ${componentLabels[
                                      component.key
                                    ].toLowerCase()}...`}
                                    className={`flex-1 px-4 py-3 rounded-xl border ${currentColors.border} ${currentColors.bg} ${currentColors.text.primary} placeholder:${currentColors.text.secondary} focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200`}
                                  />

                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() =>
                                      toggleSuggestions(component.key)
                                    }
                                    className={`px-3 py-3 ${currentColors.button.secondary} rounded-xl transition-all duration-200 hover:scale-105`}
                                    title="Afficher les suggestions"
                                  >
                                    <Lightbulb className="size-5" />
                                  </motion.button>
                                </div>

                                {/* Suggestions */}
                                <AnimatePresence>
                                  {showSuggestions[component.key] && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="overflow-hidden"
                                    >
                                      <div
                                        className={`p-4 ${currentColors.card} rounded-xl border ${currentColors.border} mt-2`}
                                      >
                                        <div className="flex items-center gap-2 mb-3">
                                          <Lightbulb
                                            className={`size-4 ${currentColors.text.secondary}`}
                                          />
                                          <span
                                            className={`text-sm font-medium ${currentColors.text.secondary}`}
                                          >
                                            Suggestions
                                          </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                          {suggestions[component.key]?.map(
                                            (suggestion, suggIndex) => (
                                              <motion.button
                                                key={suggestion}
                                                initial={{
                                                  opacity: 0,
                                                  scale: 0.8,
                                                }}
                                                animate={{
                                                  opacity: 1,
                                                  scale: 1,
                                                }}
                                                transition={{
                                                  delay: suggIndex * 0.05,
                                                }}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() =>
                                                  handleSuggestionClick(
                                                    component.key,
                                                    suggestion
                                                  )
                                                }
                                                className={`px-3 py-2 text-sm rounded-lg ${currentColors.button.secondary} hover:bg-emerald-500/20 transition-colors duration-200`}
                                              >
                                                {suggestion}
                                              </motion.button>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Colonnes 4-6: Image du repas - Full Height */}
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

export default UpdateMealModal;
