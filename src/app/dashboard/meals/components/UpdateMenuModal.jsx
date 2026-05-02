import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Apple,
  Check,
  Edit3,
  Eye,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import HandleMealModal from "./UpdateMealModal";
import ViewMealModal from "./ViewMealModal";
import {
  allergyIcons,
  categoryColors,
  dayLabels,
  days,
  getCategoryIcon,
  mealColors,
  mealTypes,
} from "./mealsStaticData";
import config from "@/config/environment";

const UpdateMenuModal = ({
  isOpen,
  onClose,
  onSave,
  currentColors,
  category,
  periodId,
}) => {
  const { user } = useUser();
  const { theme } = useTheme();
  const [meals, setMeals] = useState({});
  const [allergicChildren, setAllergicChildren] = useState({});
  const [updatedMeals, setUpdatedMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);
  const [showUpdateMealModal, setShowUpdateMealModal] = useState(false);

  const getAllergyIcon = (allergyName) => {
    return allergyIcons[allergyName] || AlertTriangle;
  };

  const CategoryIcon = getCategoryIcon(category);

  const colors = categoryColors[category][theme];

  // load menu meals & children with allergies in the same category
  useEffect(() => {
    if (!isOpen || !category) return;

    const fetchMenuData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${config.apiUrl}/menu/meals?category=${category}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch menu data");
        }

        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message || "Failed to fetch menu data");
        } else {
          setMeals(data.meals || {});
        }

        // Fetch children with allergies
        const fetchChildrenWithAllergies = async () => {
          try {
            const response = await fetch(
              `${config.apiUrl}/children/allergies?category=${category}`,
              {
                method: "GET",
                headers: {
                  "Content-Type": "application/json",
                },
                credentials: "include",
              }
            );

            if (!response.ok) {
              throw new Error("Failed to fetch children with allergies");
            }

            const data = await response.json();
            if (!data.success) {
              throw new Error(
                data.message || "Failed to fetch children with allergies"
              );
            } else {
              setAllergicChildren(data.childrenWithAllergies || {});
            }
          } catch (error) {
            console.error("Error fetching children with allergies:", error);
          }
        };

        fetchChildrenWithAllergies();
      } catch (error) {
        console.error("Error fetching menu data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [isOpen, category, user?.id]);

  const getMealData = (day, mealType) => {
    const dayMeals = meals[day] || [];
    return dayMeals.find((meal) => meal.mealType === mealType);
  };

  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
  };

  const getMealItems = (meal) => {
    if (!meal) return [];

    const items = [];

    if (meal.mealType === "Breakfast" || meal.mealType === "Gouter") {
      if (meal.drink) items.push(meal.drink);
      if (meal.snack) items.push(meal.snack);
    } else if (meal.mealType === "Lunch") {
      if (meal.starter) items.push(meal.starter);
      if (meal.main_course) items.push(meal.main_course);
    }

    return items;
  };

  const isMealUpdated = (day, mealType) => {
    return updatedMeals.some(
      (updatedMeal) =>
        updatedMeal.day === day && updatedMeal.mealType === mealType
    );
  };

  const handleViewMeal = (meal) => {
    setSelectedMeal(meal);
    setIsMealModalOpen(true);
  };

  const handleUpdateMeal = (updatedMeal) => {
    setMeals((prevMeals) => {
      const updatedMeals = { ...prevMeals };
      const dayMeals = updatedMeals[updatedMeal.dayOfWeek] || [];

      if (updatedMeal.id) {
        updatedMeals[updatedMeal.dayOfWeek] = dayMeals.map((meal) =>
          meal.id === updatedMeal.id ? updatedMeal : meal
        );
      } else {
        updatedMeals[updatedMeal.dayOfWeek] = [...dayMeals, updatedMeal];
      }

      return updatedMeals;
    });

    // Also add the meal to updatedMeals tracking
    setUpdatedMeals((prev) => [
      ...prev.filter(
        (meal) =>
          !(
            meal.day === updatedMeal.dayOfWeek &&
            meal.mealType === updatedMeal.mealType
          )
      ),
      { day: updatedMeal.dayOfWeek, mealType: updatedMeal.mealType },
    ]);
  };

  const handleCloseMealModal = () => {
    setIsMealModalOpen(false);
    setSelectedMeal(null);
  };

  const handleDeleteMeal = (day, mealTypeId) => {
    // remove it from the updatedMeals state
    setUpdatedMeals((prev) =>
      prev.filter((meal) => meal.day !== day || meal.mealType !== mealTypeId)
    );

    // remove it from the meals state
    setMeals((prevMeals) => {
      const dayMeals = prevMeals[day] || [];
      const updatedDayMeals = dayMeals.filter((meal) => {
        return meal.mealType !== mealTypeId;
      });

      const newMealsState = {
        ...prevMeals,
        [day]: updatedDayMeals,
      };

      return newMealsState;
    });

    setSelectedMeal(null);
  };

  const handleSaveMenu = async () => {
    setSaving(true);
    try {
      const payload = {
        meals: Object.values(meals).flat(),
        category: category,
      };

      const response = await fetch(
        `${config.apiUrl}/menu/period/${periodId}/meals/bulk`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const responseText = await response.text();
        console.error("erreur update menu meals", responseText);
        return;
      }

      const data = await response.json();

      if (!data.success) {
        console.error("Failed to update menu", data.message);
      } else {
        setSaveSuccess(true);

        setTimeout(() => {
          setSaveSuccess(false);
          setUpdatedMeals([]);
          onSave();
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error("Error updating menu:", error);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300"
          onClick={onClose}
        />

        {/* Modal Container */}
        <div className="flex items-center justify-center min-h-screen p-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{
              duration: 0.4,
              type: "spring",
              damping: 25,
              stiffness: 300,
            }}
            className={`relative rounded-3xl shadow-2xl max-w-[95vw] w-full`}
            style={{ height: "90vh" }}
          >
            {/* Animation de succès overlay */}
            <AnimatePresence>
              {saveSuccess && (
                <motion.div
                  className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm z-10 flex items-center justify-center rounded-3xl"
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
                      duration: 1.5,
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

            {/* Flex Container */}
            <div className="flex h-full gap-x-8">
              {/* Section principale avec animations */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.5, delay: 0.1 }}
                className={`flex-1 flex flex-col min-w-0 ${currentColors.bg} rounded-3xl shadow-2xl ${currentColors.border} border-2`}
              >
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className={`flex items-center justify-between p-6 border-b ${currentColors.border} ${currentColors.card} backdrop-blur-sm flex-shrink-0 rounded-t-3xl`}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                      className={`w-12 h-12 ${colors.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                    >
                      <CategoryIcon className={`size-6 ${colors.iconColor}`} />
                    </motion.div>
                    <div>
                      <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 }}
                        className={`text-2xl font-bold ${currentColors.text.primary} mb-1`}
                      >
                        Modifier Menu - Catégorie {category}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 }}
                        className={`text-lg ${currentColors.text.secondary}`}
                      >
                        Planning hebdomadaire des repas
                      </motion.p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <motion.button
                      onClick={handleSaveMenu}
                      disabled={saving || saveSuccess}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 relative overflow-hidden"
                      whileHover={{ scale: saving || saveSuccess ? 1 : 1.02 }}
                      whileTap={{ scale: saving || saveSuccess ? 1 : 0.98 }}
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
                              <Save className="w-4 h-4" />
                            </motion.div>
                            Sauvegarde...
                          </motion.div>
                        ) : saveSuccess ? (
                          <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="flex items-center gap-2"
                          >
                            <Check className="w-4 h-4" />
                            Sauvegardé!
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
                    <motion.button
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                      onClick={onClose}
                      className={`w-10 h-10 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105`}
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>

                {/* Content - Menu Table */}
                <div className="flex-1 overflow-hidden">
                  {loading ? (
                    <div className="flex items-center justify-center h-full">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="rounded-full h-12 w-12 border-b-2 border-emerald-500"
                      />
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="h-full overflow-auto p-6"
                    >
                      {/* Table des repas */}
                      <table className="w-full border-collapse min-w-[800px]">
                        {/* Table Header */}
                        <thead className={currentColors.text.secondary}>
                          <tr>
                            <th className="w-32 p-4 text-left top-0 bg-inherit">
                              <div className="font-semibold text-sm uppercase tracking-wide">
                                Jour
                              </div>
                            </th>
                            {mealTypes.map((mealType, index) => (
                              <motion.th
                                key={mealType.id}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.3,
                                  delay: 0.4 + index * 0.1,
                                }}
                                className="p-4 min-w-60 sticky top-0 bg-inherit"
                              >
                                <div className="flex flex-row justify-between items-center px-4">
                                  <div className="flex items-center gap-2 mb-2">
                                    <mealType.icon className="w-5 h-5" />
                                    <span className="font-semibold text-lg">
                                      {mealType.name}
                                    </span>
                                  </div>
                                  <span className="text-base opacity-75">
                                    {mealType.time}
                                  </span>
                                </div>
                              </motion.th>
                            ))}
                          </tr>
                        </thead>
                        {/* Table Body */}
                        <tbody>
                          {days.map((day, dayIndex) => (
                            <motion.tr
                              key={dayIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + dayIndex * 0.1 }}
                              className={`border-t ${currentColors.border}/30`}
                            >
                              {/* Day Label */}
                              <td className="p-4">
                                <div
                                  className={`font-medium ${currentColors.text.primary} text-lg`}
                                >
                                  {dayLabels[day]}
                                </div>
                              </td>

                              {/* Meal Slots */}
                              {mealTypes.map((mealType, mealIndex) => {
                                const mealData = getMealData(day, mealType.id);

                                return (
                                  <td
                                    key={`${day}-${mealType.id}`}
                                    className="p-2"
                                  >
                                    {mealData ? (
                                      // Meal exists - Show meal card with content and buttons
                                      <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{
                                          opacity: 1,
                                          scale: 1,
                                          boxShadow: isMealUpdated(
                                            day,
                                            mealType.id
                                          )
                                            ? "0 0 24px rgba(34, 197, 94, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.1)"
                                            : "0 8px 16px -2px rgba(0, 0, 0, 0.15)",
                                        }}
                                        transition={{
                                          delay:
                                            0.6 +
                                            dayIndex * 0.1 +
                                            mealIndex * 0.05,
                                          boxShadow: {
                                            duration: 0.6,
                                            repeat: isMealUpdated(
                                              day,
                                              mealType.id
                                            )
                                              ? 2
                                              : 0,
                                          },
                                        }}
                                        whileHover={{ scale: 1.04, y: -2 }}
                                        className={`${getMealColor(
                                          mealType.id
                                        )} rounded-2xl p-4 text-white shadow-xl relative group min-h-32 flex flex-col backdrop-blur-sm border border-white/10 overflow-hidden`}
                                      >
                                        {/* Gradient overlay effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent rounded-2xl pointer-events-none" />

                                        {/* Updated indicator - Refined */}
                                        <AnimatePresence>
                                          {isMealUpdated(day, mealType.id) && (
                                            <motion.div
                                              className="absolute top-2 right-2 size-6 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white/30 z-20"
                                              initial={{
                                                scale: 0,
                                                rotate: -180,
                                              }}
                                              animate={{ scale: 1, rotate: 0 }}
                                              exit={{ scale: 0, rotate: 180 }}
                                              transition={{
                                                duration: 0.4,
                                                type: "spring",
                                                stiffness: 200,
                                              }}
                                            >
                                              <Check
                                                className="size-3.5 text-white"
                                                strokeWidth={3}
                                              />
                                            </motion.div>
                                          )}
                                        </AnimatePresence>

                                        {/* Meal content */}
                                        <div className="flex flex-col h-full justify-between relative z-10">
                                          {/* Meal type header with icon */}
                                          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                                              {mealType.name}
                                            </span>
                                          </div>

                                          {/* Liste des éléments */}
                                          <div className="flex-1 space-y-2 mb-3">
                                            {getMealItems(mealData).map(
                                              (item, index) => (
                                                <div
                                                  key={index}
                                                  className="flex items-start gap-2.5 group/item"
                                                >
                                                  <span className="text-white/70 text-xs mt-1 font-bold flex-shrink-0">
                                                    ◆
                                                  </span>
                                                  <span className="text-sm leading-snug font-medium text-white/95 line-clamp-2">
                                                    {item.length > 35
                                                      ? `${item.substring(
                                                          0,
                                                          32
                                                        )}...`
                                                      : item}
                                                  </span>
                                                </div>
                                              )
                                            )}
                                          </div>

                                          {/* Action buttons - Bottom */}
                                          <div className="flex justify-center gap-2.5">
                                            <motion.button
                                              whileHover={{
                                                scale: 1.15,
                                                rotate: 5,
                                              }}
                                              whileTap={{ scale: 0.85 }}
                                              onClick={() =>
                                                handleViewMeal(mealData)
                                              }
                                              className="p-2 bg-white/20 border border-white/40 rounded-lg hover:bg-white/30 transition-all duration-200 backdrop-blur-md shadow-md hover:shadow-lg hover:border-white/60 group/btn"
                                              title="Voir le repas"
                                            >
                                              <Eye className="size-4 text-white group-hover/btn:scale-110 transition-transform" />
                                            </motion.button>

                                            <motion.button
                                              whileHover={{
                                                scale: 1.15,
                                                rotate: -5,
                                              }}
                                              whileTap={{ scale: 0.85 }}
                                              onClick={() => {
                                                setSelectedMeal(mealData);
                                                setShowUpdateMealModal(true);
                                              }}
                                              className="p-2 bg-blue-400/25 border border-blue-400/40 rounded-lg hover:bg-blue-400/35 transition-all duration-200 backdrop-blur-md shadow-md hover:shadow-lg hover:border-blue-400/60 group/btn"
                                              title="Modifier le repas"
                                            >
                                              <Edit3 className="size-4 text-blue-200 group-hover/btn:text-blue-100 group-hover/btn:scale-110 transition-all" />
                                            </motion.button>

                                            <motion.button
                                              whileHover={{
                                                scale: 1.15,
                                                rotate: 5,
                                              }}
                                              whileTap={{ scale: 0.85 }}
                                              onClick={() => {
                                                handleDeleteMeal(
                                                  day,
                                                  mealType.id
                                                );
                                              }}
                                              className="p-2 bg-red-500/30 border border-red-400/40 rounded-lg hover:bg-red-500/40 transition-all duration-200 backdrop-blur-md shadow-md hover:shadow-lg hover:border-red-400/60 group/btn"
                                              title="Supprimer le repas"
                                            >
                                              <Trash2 className="size-4 text-red-200 group-hover/btn:text-red-100 group-hover/btn:scale-110 transition-all" />
                                            </motion.button>
                                          </div>
                                        </div>
                                      </motion.div>
                                    ) : (
                                      // Empty slot
                                      <motion.button
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                          delay:
                                            0.6 +
                                            dayIndex * 0.1 +
                                            mealIndex * 0.05,
                                        }}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => {
                                          setSelectedMeal({
                                            dayOfWeek: day,
                                            mealType: mealType.id,
                                            category: category,
                                          });
                                          setShowUpdateMealModal(true);
                                        }}
                                        className={`w-full h-32 ${currentColors.card} border-2 border-dashed ${currentColors.border} rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:border-emerald-500/60 hover:bg-emerald-500/5 group relative overflow-hidden`}
                                      >
                                        {/* Background glow on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-transparent to-transparent group-hover:from-emerald-500/5 transition-all duration-300 rounded-2xl" />

                                        <motion.div
                                          animate={{
                                            y: [0, -4, 0],
                                            scale: [1, 1.1, 1],
                                          }}
                                          transition={{
                                            duration: 2.5,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                          }}
                                          className="relative z-10"
                                        >
                                          <Plus
                                            className={`size-7 ${currentColors.text.secondary} group-hover:text-emerald-500 transition-colors duration-300 font-bold`}
                                          />
                                        </motion.div>
                                        <span
                                          className={`text-sm font-semibold ${currentColors.text.secondary} group-hover:text-emerald-500 transition-colors duration-300 relative z-10`}
                                        >
                                          Ajouter {mealType.name.toLowerCase()}
                                        </span>
                                      </motion.button>
                                    )}
                                  </td>
                                );
                              })}
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Allergies Sidebar avec animations */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className={`w-96 flex-shrink-0 ${currentColors.bg} rounded-3xl shadow-2xl ${currentColors.border} border-2 flex flex-col`}
              >
                {/* Header des allergies */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="p-4 border-b border-gray-600/30 flex-shrink-0"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      <Apple className={`size-6 text-red-500`} />
                    </motion.div>
                    <h3
                      className={`font-bold text-lg ${currentColors.text.primary}`}
                    >
                      Allergies Alimentaires
                    </h3>
                  </div>
                  <p className={`text-sm ${currentColors.text.secondary}`}>
                    Enfants avec restrictions alimentaires
                  </p>
                </motion.div>

                {/* Content des allergies */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex-1 p-4 overflow-y-auto"
                >
                  <div className="space-y-4">
                    {Object.keys(allergicChildren).length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.6 }}
                        className="text-center py-8"
                      >
                        <div
                          className={`w-16 h-16 rounded-full ${currentColors.card} flex items-center justify-center mx-auto mb-3`}
                        >
                          <AlertTriangle
                            className={`w-8 h-8 ${currentColors.text.secondary} opacity-50`}
                          />
                        </div>
                        <p
                          className={`text-sm ${currentColors.text.secondary}`}
                        >
                          Aucune allergie signalée pour cette catégorie
                        </p>
                      </motion.div>
                    ) : (
                      Object.entries(allergicChildren).map(
                        ([allergyName, children], allergyIndex) => {
                          const AllergyIcon = getAllergyIcon(allergyName);

                          return (
                            <motion.div
                              key={allergyName}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.6 + allergyIndex * 0.2 }}
                              className={`${currentColors.card} rounded-xl border ${currentColors.border} shadow-sm overflow-hidden`}
                            >
                              {/* Allergie Header */}
                              <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + allergyIndex * 0.2 }}
                                className={`bg-gradient-to-r from-red-500/10 to-orange-500/10 p-3 border-b ${currentColors.border}`}
                              >
                                <div className="flex items-center gap-3">
                                  <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{
                                      delay: 0.8 + allergyIndex * 0.2,
                                    }}
                                    className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center"
                                  >
                                    <AllergyIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
                                  </motion.div>
                                  <div className="flex-1">
                                    <h4
                                      className={`font-semibold text-sm ${currentColors.text.primary}`}
                                    >
                                      {allergyName}
                                    </h4>
                                    <p
                                      className={`text-xs ${currentColors.text.secondary}`}
                                    >
                                      {children.length} enfant
                                      {children.length > 1 ? "s" : ""}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>

                              {/* Liste des enfants */}
                              <div className="p-3 space-y-3">
                                {children.map((child, childIndex) => (
                                  <motion.div
                                    key={`${child.child_name}-${childIndex}`}
                                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    transition={{
                                      delay:
                                        0.9 +
                                        allergyIndex * 0.2 +
                                        childIndex * 0.1,
                                    }}
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-center gap-3 p-2 rounded-lg transition-all duration-200"
                                  >
                                    {/* Photo de profil avec genre */}
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={{
                                        delay:
                                          1 +
                                          allergyIndex * 0.2 +
                                          childIndex * 0.1,
                                      }}
                                      className="relative"
                                    >
                                      <div className="size-14 rounded-full overflow-hidden">
                                        {child.profile_picture ? (
                                          <img
                                            src={child.profile_picture}
                                            alt={child.child_name}
                                            className="w-full h-full object-cover"
                                          />
                                        ) : (
                                          <div
                                            className={`size-full rounded-full flex items-center justify-center ${
                                              child.gender === "H"
                                                ? "bg-blue-400"
                                                : "bg-pink-300"
                                            } ring-2 ring-white shadow-lg`}
                                          >
                                            {child.gender === "H" ? (
                                              <CgBoy
                                                className={`w-6 h-6 text-white`}
                                              />
                                            ) : (
                                              <CgGirl
                                                className={`w-6 h-6 text-white`}
                                              />
                                            )}
                                          </div>
                                        )}
                                      </div>

                                      {/* Badge genre */}
                                      {child.profile_picture && (
                                        <div
                                          className={`absolute -bottom-1 right-0 size-4 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                                            child.gender === "F"
                                              ? "bg-gradient-to-br from-pink-400 to-pink-600"
                                              : "bg-gradient-to-br from-blue-400 to-blue-600"
                                          }`}
                                        />
                                      )}
                                    </motion.div>

                                    {/* Informations enfant */}
                                    <div className="flex-1 min-w-0">
                                      <motion.h5
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{
                                          delay:
                                            1.1 +
                                            allergyIndex * 0.2 +
                                            childIndex * 0.1,
                                        }}
                                        className={`font-semibold text-base ${currentColors.text.primary} truncate`}
                                      >
                                        {child.child_name}
                                      </motion.h5>
                                      <motion.p
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                          delay:
                                            1.2 +
                                            allergyIndex * 0.2 +
                                            childIndex * 0.1,
                                        }}
                                        className={`text-xs tracking-wider ${currentColors.text.secondary} truncate`}
                                      >
                                        {child.classroom}
                                      </motion.p>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          );
                        }
                      )
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* View Meal Modal */}
      {selectedMeal && (
        <ViewMealModal
          isOpen={isMealModalOpen}
          onClose={handleCloseMealModal}
          currentColors={currentColors}
          mealData={selectedMeal}
          category={category}
        />
      )}

      {/* Update Meal Modal */}
      {selectedMeal && showUpdateMealModal && (
        <HandleMealModal
          type={selectedMeal.id ? "Modifier" : "Ajouter"}
          isOpen={showUpdateMealModal}
          onClose={() => setShowUpdateMealModal(false)}
          currentColors={currentColors}
          mealData={selectedMeal}
          category={category}
          onSave={(updatedMeal) => {
            handleUpdateMeal(updatedMeal);
          }}
        />
      )}
    </>
  );
};

export default UpdateMenuModal;
