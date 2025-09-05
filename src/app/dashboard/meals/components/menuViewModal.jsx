import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import {
  Baby,
  Coffee,
  Edit3,
  Eye,
  GraduationCap,
  Plus,
  Puzzle,
  Trash2,
  UtensilsCrossed,
  X,
  AlertTriangle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { PiLego } from "react-icons/pi";

const HandleMenuModal = ({ isOpen, onClose, currentColors, category, data , type }) => {
  const { user } = useUser();
  const { theme } = useTheme();
  const [menuData, setMenuData] = useState([]);
  const [allergicChildren, setAllergicChildren] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock data pour les tests
  const mockAllergicChildren = [
    {
      id: 1,
      name: "Emma Dubois",
      allergies: ["Arachides", "Lactose"],
      category: "BEBE"
    },
    {
      id: 2,
      name: "Lucas Martin",
      allergies: ["Gluten", "Œufs"],
      category: "PETIT"
    },
    {
      id: 3,
      name: "Chloé Bernard",
      allergies: ["Fruits de mer"],
      category: "MOYEN"
    },
    {
      id: 4,
      name: "Noah Petit",
      allergies: ["Soja", "Fruits à coque"],
      category: "GRAND"
    },
    {
      id: 5,
      name: "Sophie Moreau",
      allergies: ["Lait de vache"],
      category: "BEBE"
    },
    {
      id: 6,
      name: "Thomas Durand",
      allergies: ["Poisson", "Sésame"],
      category: "PETIT"
    }
  ];

  const mockMeals = [
    // Lundi
    {
      id: 1,
      name: "Porridge aux fruits",
      description: "Porridge d'avoine avec compote de pommes et bananes",
      dayOfWeek: "MONDAY",
      mealType: 1,
      category: "BEBE"
    },
    {
      id: 2,
      name: "Purée de légumes",
      description: "Purée de courgettes et carottes avec un peu de viande hachée",
      dayOfWeek: "MONDAY",
      mealType: 2,
      category: "BEBE"
    },
    {
      id: 3,
      name: "Compote de poires",
      description: "Compote maison sans sucre ajouté",
      dayOfWeek: "MONDAY",
      mealType: 3,
      category: "BEBE"
    },
    // Mardi
    {
      id: 4,
      name: "Céréales au lait",
      description: "Céréales enrichies avec lait maternel ou infantile",
      dayOfWeek: "TUESDAY",
      mealType: 1,
      category: "BEBE"
    },
    {
      id: 5,
      name: "Tartines au fromage",
      description: "Pain complet avec fromage frais et concombre",
      dayOfWeek: "TUESDAY",
      mealType: 1,
      category: "PETIT"
    },
    {
      id: 6,
      name: "Spaghetti bolognaise",
      description: "Pâtes avec sauce tomate et viande hachée, légumes cachés",
      dayOfWeek: "TUESDAY",
      mealType: 2,
      category: "PETIT"
    },
    // Mercredi
    {
      id: 7,
      name: "Pain perdu",
      description: "Pain perdu aux œufs avec sirop d'érable",
      dayOfWeek: "WEDNESDAY",
      mealType: 1,
      category: "MOYEN"
    },
    {
      id: 8,
      name: "Gratin de légumes",
      description: "Gratin de courgettes, aubergines et béchamel légère",
      dayOfWeek: "WEDNESDAY",
      mealType: 2,
      category: "MOYEN"
    },
    {
      id: 9,
      name: "Yaourt aux fruits",
      description: "Yaourt nature avec morceaux de fruits frais",
      dayOfWeek: "WEDNESDAY",
      mealType: 3,
      category: "MOYEN"
    },
    // Jeudi
    {
      id: 10,
      name: "Smoothie bowl",
      description: "Smoothie à la banane et baies avec granola",
      dayOfWeek: "THURSDAY",
      mealType: 1,
      category: "GRAND"
    },
    {
      id: 11,
      name: "Curry de légumes",
      description: "Curry doux avec riz basmati et légumes de saison",
      dayOfWeek: "THURSDAY",
      mealType: 2,
      category: "GRAND"
    },
    {
      id: 12,
      name: "Muffins maison",
      description: "Muffins aux myrtilles fait maison, peu sucrés",
      dayOfWeek: "THURSDAY",
      mealType: 3,
      category: "GRAND"
    },
    // Vendredi - quelques repas pour d'autres catégories
    {
      id: 13,
      name: "Croissant au jambon",
      description: "Mini croissant avec jambon de dinde et salade",
      dayOfWeek: "FRIDAY",
      mealType: 1,
      category: "MOYEN"
    },
    {
      id: 14,
      name: "Fish & chips maison",
      description: "Poisson pané au four avec frites de patates douces",
      dayOfWeek: "FRIDAY",
      mealType: 2,
      category: "GRAND"
    },
    {
      id: 15,
      name: "Biberon lait",
      description: "Lait maternel ou lait infantile adapté",
      dayOfWeek: "SUNDAY",
      mealType: 1,
      category: "BEBE"
    }
  ];

  // Jours de la semaine
  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];
  const dayLabels = {
    SUNDAY: "Dimanche",
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
  };

  // Types de repas
  const mealTypes = [
    { id: 1, name: "Petit-déjeuner", icon: Coffee, time: "08:00-08:00" },
    { id: 2, name: "Déjeuner", icon: UtensilsCrossed, time: "12:00-13:30" },
    { id: 3, name: "Goûter", icon: Coffee, time: "17:30-17:45" },
  ];

  // Icônes des catégories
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
        // Simuler un délai d'API
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Utiliser les données mock filtrées par catégorie
        const filteredMeals = mockMeals.filter(meal => meal.category === category);
        const filteredChildren = mockAllergicChildren.filter(child => child.category === category);

        setMenuData(filteredMeals);
        setAllergicChildren(filteredChildren);

        // Code API réel commenté pour les tests
        /*
        const menuResponse = await fetch(
          `http://localhost:3001/menu/category/${category}?admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          }
        );

        if (menuResponse.ok) {
          const menuResult = await menuResponse.json();
          if (menuResult.success) {
            setMenuData(menuResult.menus || []);
          }
        }

        const childrenResponse = await fetch(
          `http://localhost:3001/children/allergies?category=${category}&admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          }
        );

        if (childrenResponse.ok) {
          const childrenResult = await childrenResponse.json();
          if (childrenResult.success) {
            setAllergicChildren(childrenResult.children || []);
          }
        }
        */
      } catch (error) {
        console.error("Error fetching menu data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [isOpen, category]);

  // Get meal data for specific day and meal type
  const getMealData = (day, mealType) => {
    return menuData.find(
      (meal) => meal.dayOfWeek === day && meal.mealType === mealType
    );
  };

  // Color schemes for meal types
  const mealColors = {
    1: {
      // Petit-déjeuner
      light: "bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500",
      dark: "bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-600",
    },
    2: {
      // Déjeuner
      light: "bg-gradient-to-br from-emerald-400 via-green-400 to-teal-500",
      dark: "bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600",
    },
    3: {
      // Goûter
      light: "bg-gradient-to-br from-purple-400 via-pink-400 to-rose-500",
      dark: "bg-gradient-to-br from-purple-500 via-pink-500 to-rose-600",
    },
  };

  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
  };

  const handleAddMeal = (day, mealType) => {
    // Logic to add meal
    console.log(`Add meal for ${day}, meal type ${mealType}`);
  };

  const handleEditMeal = (mealId) => {
    // Logic to edit meal
    console.log(`Edit meal ${mealId}`);
  };

  const handleDeleteMeal = (mealId) => {
    // Logic to delete meal
    console.log(`Delete meal ${mealId}`);
  };

  const handleViewMeal = (mealId) => {
    // Logic to view meal details
    console.log(`View meal ${mealId}`);
  };

  if (!isOpen) return null;

  return (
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
          style={{ height: '90vh' }} // Hauteur fixe
        >
          {/* Flex Container au lieu de Grid */}
          <div className="flex h-full gap-x-8">
            {/* Section principale */}
            <div className={`flex-1 flex flex-col min-w-0 ${currentColors.bg} rounded-3xl shadow-2xl  ${currentColors.border} border-2`}>
              {/* Header */}
              <div
                className={`flex items-center justify-between p-6 border-b ${currentColors.border} ${currentColors.card} backdrop-blur-sm flex-shrink-0`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${colors.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <CategoryIcon className={`size-6 ${colors.iconColor}`} />
                  </div>
                  <div>
                    <h2
                      className={`text-2xl font-bold ${currentColors.text.primary} mb-1`}
                    >
                      Menus - Catégorie {category}
                    </h2>
                    <p className={`text-lg ${currentColors.text.secondary}`}>
                      Planning hebdomadaire des repas
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className={`w-10 h-10 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content - Menu Table avec hauteur définie */}
              <div className="flex-1 overflow-hidden">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
                  </div>
                ) : (
                  <div className="h-full overflow-auto p-6">
                    <table className="w-full border-collapse min-w-[800px]">
                      <thead className={currentColors.text.secondary}>
                        <tr>
                          <th className="w-32 p-4 text-left  top-0 bg-inherit">
                            <div className="font-semibold text-sm uppercase tracking-wide">
                              Jour
                            </div>
                          </th>
                          {mealTypes.map((mealType) => (
                            <th key={mealType.id} className="p-4 min-w-60 sticky top-0 bg-inherit">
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
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {days.map((day, dayIndex) => (
                          <motion.tr
                            key={dayIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: dayIndex * 0.1 }}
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
                            {mealTypes.map((mealType) => {
                              const mealData = getMealData(day, mealType.id);

                              return (
                                <td
                                  key={`${day}-${mealType.id}`}
                                  className="p-2"
                                >
                                  {mealData ? (
                                    // Meal exists
                                    <motion.div
                                      whileHover={{ scale: 1.02 }}
                                      className={`${getMealColor(
                                        mealType.id
                                      )} rounded-xl p-4 ${
                                        theme === "dark"
                                          ? "text-white"
                                          : "text-white"
                                      } shadow-lg relative group`}
                                    >
                                      <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1 min-w-0">
                                          <h3 className="font-bold text-base mb-1 truncate">
                                            {mealData.name || "Menu du jour"}
                                          </h3>
                                          <p className="text-sm opacity-90 line-clamp-2">
                                            {mealData.description ||
                                              "Description du repas"}
                                          </p>
                                        </div>
                                      </div>

                                      {/* Action buttons */}
                                      <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                          onClick={() =>
                                            handleViewMeal(mealData.id)
                                          }
                                          className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                                        >
                                          <Eye className="w-3 h-3" />
                                        </button>
                                        <button
                                          onClick={() =>
                                            handleEditMeal(mealData.id)
                                          }
                                          className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                                        >
                                          <Edit3 className="w-3 h-3" />
                                        </button>
                                        <button
                                          onClick={() =>
                                            handleDeleteMeal(mealData.id)
                                          }
                                          className="p-1.5 bg-red-500/30 rounded-lg hover:bg-red-500/50 transition-colors"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </motion.div>
                                  ) : (
                                    // Empty slot
                                    <motion.button
                                      whileHover={{ scale: 1.02 }}
                                      whileTap={{ scale: 0.98 }}
                                      onClick={() =>
                                        handleAddMeal(day, mealType.id)
                                      }
                                      className={`w-full h-24 ${currentColors.card} border-2 border-dashed ${currentColors.border} rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:border-emerald-400 group`}
                                    >
                                      <Plus
                                        className={`size-6 ${currentColors.text.secondary} group-hover:text-emerald-400`}
                                      />
                                      <span
                                        className={`text-sm ${currentColors.text.secondary} group-hover:text-emerald-400`}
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
                  </div>
                )}
              </div>
            </div>

            {/* Allergies Sidebar */}
            <div
              className={`w-80 flex-shrink-0 ${currentColors.bg} rounded-3xl shadow-2xl ${currentColors.border} border-2 ${currentColors.border} flex flex-col`}
            >
              {/* Header des allergies */}
              <div className="p-4 border-b border-gray-600/30 flex-shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  <h3
                    className={`font-bold text-lg ${currentColors.text.primary}`}
                  >
                    Allergies
                  </h3>
                </div>
                <p className={`text-sm ${currentColors.text.secondary}`}>
                  Enfants avec restrictions alimentaires
                </p>
              </div>

              {/* Content des allergies */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-3">
                  {allergicChildren.length === 0 ? (
                    <div className="text-center py-8">
                      <div
                        className={`w-16 h-16 rounded-full ${currentColors.card} flex items-center justify-center mx-auto mb-3`}
                      >
                        <AlertTriangle
                          className={`w-8 h-8 ${currentColors.text.secondary} opacity-50`}
                        />
                      </div>
                      <p className={`text-sm ${currentColors.text.secondary}`}>
                        Aucune allergie signalée pour cette catégorie
                      </p>
                    </div>
                  ) : (
                    allergicChildren.map((child, index) => (
                      <motion.div
                        key={child.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`${currentColors.card} rounded-xl p-3 border ${currentColors.border} shadow-sm`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">
                              {child.name?.charAt(0) || "E"}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4
                              className={`font-semibold ${currentColors.text.primary} text-sm mb-1`}
                            >
                              {child.name}
                            </h4>
                            <div className="flex flex-wrap gap-1">
                              {child.allergies?.map((allergy, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded-full"
                                >
                                  {allergy}
                                </span>
                              )) || (
                                <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs rounded-full">
                                  Non spécifié
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HandleMenuModal;