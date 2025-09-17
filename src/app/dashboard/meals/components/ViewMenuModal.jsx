import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Apple,
  Baby,
  Bean,
  Coffee,
  Egg,
  Eye,
  FishSymbol,
  GraduationCap,
  Leaf,
  LoaderCircle,
  Milk,
  Nut,
  Puzzle,
  Shrimp,
  UtensilsCrossed,
  Wheat,
  X,
  Cookie,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import { PiLego } from "react-icons/pi";
import { TbBrandPeanut } from "react-icons/tb";
import ViewMealModal from "./ViewMealModal"; // Import du nouveau modal

const ViewMenuModal = ({ isOpen, onClose, currentColors, category }) => {
  const { user } = useUser();
  const { theme } = useTheme();
  const [menuData, setMenuData] = useState({});
  const [allergicChildren, setAllergicChildren] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);

  // Mapping des allergies alimentaires avec leurs icônes
  const allergyIcons = {
    "Lait de vache": Milk,
    Œufs: Egg,
    Arachides: TbBrandPeanut,
    "Fruits à coque": Nut,
    Poisson: FishSymbol,
    "Fruits de mer / crustacés": Shrimp,
    Soja: Bean,
    "Blé / gluten": Wheat,
    Sésame: Leaf,
  };

  // Fonction pour obtenir l'icône d'une allergie
  const getAllergyIcon = (allergyName) => {
    return allergyIcons[allergyName] || AlertTriangle;
  };

  // Jours de la semaine
  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];
  const dayLabels = {
    SUNDAY: "Dimanche",
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
  };

  // Types de repas avec mapping vers les types du serveur
  const mealTypes = [
    {
      id: "Breakfast",
      name: "Petit-déjeuner",
      icon: Coffee,
      time: "08:00-08:30",
    },
    {
      id: "Lunch",
      name: "Déjeuner",
      icon: UtensilsCrossed,
      time: "12:00-13:30",
    },
    { id: "Gouter", name: "Goûter", icon: Cookie, time: "17:30-17:45" },
  ];

  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case "BEBE":
        return Baby;
      case "PETIT":
        return Puzzle;
      case "MOYEN":
        return PiLego;
      case "GRAND":
        return GraduationCap;
      default:
        return Baby;
    }
  };

  const CategoryIcon = getCategoryIcon(category);

  const categoryColors = {
    BEBE: {
      light: {
        gradient:
          "bg-gradient-to-br from-yellow-400 via-amber-300 to-orange-500",
        progress: "bg-yellow-200/50",
        progressFill: "bg-gradient-to-r from-yellow-500 to-amber-600",
        iconBg: "bg-yellow-500/20",
        iconColor: "text-yellow-700",
        nameColor: "text-yellow-800",
      },
      dark: {
        gradient:
          "bg-gradient-to-br from-yellow-500 via-amber-600 to-orange-600",
        progress: "bg-yellow-800/30",
        progressFill: "bg-gradient-to-r from-yellow-400 to-amber-500",
        iconBg: "bg-yellow-500/30",
        iconColor: "text-yellow-300",
        nameColor: "text-yellow-200",
      },
    },
    PETIT: {
      light: {
        gradient: "bg-gradient-to-br from-blue-400 via-indigo-400 to-blue-600",
        progress: "bg-blue-200/50",
        progressFill: "bg-gradient-to-r from-blue-500 to-indigo-600",
        iconBg: "bg-blue-500/20",
        iconColor: "text-blue-700",
        nameColor: "text-blue-800",
      },
      dark: {
        gradient: "bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-600",
        progress: "bg-blue-800/30",
        progressFill: "bg-gradient-to-r from-blue-400 to-indigo-500",
        iconBg: "bg-blue-500/30",
        iconColor: "text-blue-300",
        nameColor: "text-blue-200",
      },
    },
    MOYEN: {
      light: {
        gradient:
          "bg-gradient-to-br from-green-400 via-emerald-400 to-teal-500",
        progress: "bg-green-200/50",
        progressFill: "bg-gradient-to-r from-green-500 to-emerald-600",
        iconBg: "bg-green-500/20",
        iconColor: "text-green-700",
        nameColor: "text-green-800",
      },
      dark: {
        gradient:
          "bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600",
        progress: "bg-green-800/30",
        progressFill: "bg-gradient-to-r from-green-400 to-emerald-500",
        iconBg: "bg-green-500/30",
        iconColor: "text-green-300",
        nameColor: "text-green-200",
      },
    },
    GRAND: {
      light: {
        gradient:
          "bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-500",
        progress: "bg-pink-200/50",
        progressFill: "bg-gradient-to-r from-pink-500 to-purple-600",
        iconBg: "bg-pink-500/20",
        iconColor: "text-pink-700",
        nameColor: "text-pink-800",
      },
      dark: {
        gradient:
          "bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-600",
        progress: "bg-pink-800/30",
        progressFill: "bg-gradient-to-r from-pink-400 to-purple-500",
        iconBg: "bg-pink-500/30",
        iconColor: "text-pink-300",
        nameColor: "text-pink-200",
      },
    },
  };

  const colors = categoryColors[category][theme];

  // Fetch menu data when modal opens
  useEffect(() => {
    if (!isOpen || !category) return;

    const fetchMenuData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3001/menu/meals?admin_id=${user.id}&category=${category}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch menu data");
        }

        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message || "Failed to fetch menu data");
        } else {
          setMenuData(data.meals || {});
        }

        // Fetch children with allergies
        const fetchChildrenWithAllergies = async () => {
          try {
            // Pour les tests, utiliser les données mock
            // setAllergicChildren(mockAllergicChildrenResponse.childrenWithAllergies);

            // Code API réel
            const response = await fetch(
              `http://localhost:3001/children/allergies?admin_id=${user.id}&category=${category}`,
              {
                method: "GET",
                headers: {
                  "Content-Type": "application/json",
                },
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
        // En cas d'erreur, utiliser les données mock
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [isOpen, category, user?.id]);

  // Fonction pour obtenir les repas d'un jour spécifique
  const getMealData = (day, mealType) => {
    const dayMeals = menuData[day] || [];
    return dayMeals.find((meal) => meal.mealType === mealType);
  };

  // Fonction pour obtenir les éléments à afficher dans la cellule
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

  const mealColors = {
    Breakfast: {
      light: "bg-gradient-to-tl from-orange-300 via-amber-300 to-yellow-300",
      dark: "bg-gradient-to-tl from-orange-500 via-amber-500 to-yellow-500",
    },
    Lunch: {
      light: "bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400",
      dark: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500",
    },
    Gouter: {
      light: "bg-gradient-to-br from-violet-400 via-purple-400 to-pink-400",
      dark: "bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500",
    },
  };

  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
  };

  // Fonction pour ouvrir le modal de détail d'un repas
  const handleViewMeal = (meal) => {
    setSelectedMeal(meal);
    setIsMealModalOpen(true);
  };

  // Fonction pour fermer le modal de détail d'un repas
  const handleCloseMealModal = () => {
    setIsMealModalOpen(false);
    setSelectedMeal(null);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Container */}
        <div className="flex items-center justify-center min-h-screen p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`relative rounded-3xl shadow-2xl max-w-[95vw] w-full`}
            style={{ height: "90vh" }}
          >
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
                        Menu - Catégorie {category}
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
                  <motion.button
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                    onClick={onClose}
                    className={`w-10 h-10 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105`}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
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
                                      // Meal exists - Show meal card with content
                                      <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                          delay:
                                            0.6 +
                                            dayIndex * 0.1 +
                                            mealIndex * 0.05,
                                        }}
                                        whileHover={{ scale: 1.02 }}
                                        className={`${getMealColor(
                                          mealType.id
                                        )} rounded-xl p-4 ${
                                          theme === "dark"
                                            ? "text-white"
                                            : "text-white"
                                        } shadow-lg relative group min-h-20 flex flex-col`}
                                      >
                                        {/* Meal content */}
                                        <div className="flex flex-col h-full justify-between">
                                          {/* Liste des éléments avec points */}
                                          <div className="flex-1 space-y-1">
                                            {getMealItems(mealData).map(
                                              (item, index) => (
                                                <div
                                                  key={index}
                                                  className="flex items-start gap-2"
                                                >
                                                  <span className="text-white/80 text-xs mt-1">
                                                    •
                                                  </span>
                                                  <span className="text-sm tracking-wider font-medium opacity-95 leading-tight">
                                                    {item.length > 15
                                                      ? `${item.substring(
                                                          0,
                                                          35
                                                        )}...`
                                                      : item}
                                                  </span>
                                                </div>
                                              )
                                            )}
                                          </div>

                                          {/* Action button - Bottom right */}
                                          <div className="flex justify-end mt-3">
                                            <motion.button
                                              whileHover={{ scale: 1.1 }}
                                              whileTap={{ scale: 0.95 }}
                                              onClick={() =>
                                                handleViewMeal(mealData)
                                              }
                                              className="p-1.5 bg-white/20 border border-white/30 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
                                              title="Voir le repas"
                                            >
                                              <Eye className="size-4" />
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
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`w-full h-24 ${currentColors.card} border-2 border-dashed ${currentColors.border} rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:border-emerald-400 group`}
                                      >
                                        <motion.div
                                          animate={{ rotate: 360 }}
                                          transition={{
                                            duration: 10,
                                            repeat: Infinity,
                                            ease: "linear",
                                          }}
                                        >
                                          <LoaderCircle
                                            className={`size-6 ${currentColors.text.secondary} group-hover:text-emerald-400`}
                                          />
                                        </motion.div>
                                        <span
                                          className={`text-sm ${currentColors.text.secondary} group-hover:text-emerald-400`}
                                        >
                                          Pas de {mealType.name.toLowerCase()}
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
      </div>

      {/* ViewMealModal */}
      <ViewMealModal
        isOpen={isMealModalOpen}
        onClose={handleCloseMealModal}
        currentColors={currentColors}
        mealData={selectedMeal}
        category={category}
      />
    </>
  );
};

export default ViewMenuModal;
