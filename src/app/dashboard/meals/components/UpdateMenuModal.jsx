import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import {
  AlertTriangle,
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
} from "lucide-react";
import { useEffect, useState } from "react";
import { PiLego } from "react-icons/pi";

const UpdateMenuModal = ({ isOpen, onClose, currentColors, category }) => {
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
      category: "BEBE",
    },
    {
      id: 2,
      name: "Lucas Martin",
      allergies: ["Gluten", "Å'ufs"],
      category: "PETIT",
    },
    {
      id: 3,
      name: "ChloÃ© Bernard",
      allergies: ["Fruits de mer"],
      category: "MOYEN",
    },
    {
      id: 4,
      name: "Noah Petit",
      allergies: ["Soja", "Fruits Ã  coque"],
      category: "GRAND",
    },
    {
      id: 5,
      name: "Sophie Moreau",
      allergies: ["Lait de vache"],
      category: "BEBE",
    },
    {
      id: 6,
      name: "Thomas Durand",
      allergies: ["Poisson", "SÃ©same"],
      category: "PETIT",
    },
  ];

  const mockMeals = [
    // Lundi
    {
      id: 1,
      name: "Porridge aux fruits",
      description: "Porridge d'avoine avec compote de pommes et bananes",
      dayOfWeek: "MONDAY",
      mealType: 1,
      category: "BEBE",
    },
    {
      id: 2,
      name: "PurÃ©e de lÃ©gumes",
      description:
        "PurÃ©e de courgettes et carottes avec un peu de viande hachÃ©e",
      dayOfWeek: "MONDAY",
      mealType: 2,
      category: "BEBE",
    },
    {
      id: 3,
      name: "Compote de poires",
      description: "Compote maison sans sucre ajoutÃ©",
      dayOfWeek: "MONDAY",
      mealType: 3,
      category: "BEBE",
    },
    // Mardi
    {
      id: 4,
      name: "CÃ©rÃ©ales au lait",
      description: "CÃ©rÃ©ales enrichies avec lait maternel ou infantile",
      dayOfWeek: "TUESDAY",
      mealType: 1,
      category: "BEBE",
    },
    {
      id: 5,
      name: "Tartines au fromage",
      description: "Pain complet avec fromage frais et concombre",
      dayOfWeek: "TUESDAY",
      mealType: 1,
      category: "PETIT",
    },
    {
      id: 6,
      name: "Spaghetti bolognaise",
      description:
        "PÃ¢tes avec sauce tomate et viande hachÃ©e, lÃ©gumes cachÃ©s",
      dayOfWeek: "TUESDAY",
      mealType: 2,
      category: "PETIT",
    },
    // Mercredi
    {
      id: 7,
      name: "Pain perdu",
      description: "Pain perdu aux œufs avec sirop d'érable",
      dayOfWeek: "WEDNESDAY",
      mealType: 1,
      category: "MOYEN",
    },
    {
      id: 8,
      name: "Gratin de lÃ©gumes",
      description: "Gratin de courgettes, aubergines et bÃ©chamel lÃ©gÃ¨re",
      dayOfWeek: "WEDNESDAY",
      mealType: 2,
      category: "MOYEN",
    },
    {
      id: 9,
      name: "Yaourt aux fruits",
      description: "Yaourt nature avec morceaux de fruits frais",
      dayOfWeek: "WEDNESDAY",
      mealType: 3,
      category: "MOYEN",
    },
    // Jeudi
    {
      id: 10,
      name: "Smoothie bowl",
      description: "Smoothie Ã  la banane et baies avec granola",
      dayOfWeek: "THURSDAY",
      mealType: 1,
      category: "GRAND",
    },
    {
      id: 11,
      name: "Curry de lÃ©gumes",
      description: "Curry doux avec riz basmati et lÃ©gumes de saison",
      dayOfWeek: "THURSDAY",
      mealType: 2,
      category: "GRAND",
    },
    {
      id: 12,
      name: "Muffins maison",
      description: "Muffins aux myrtilles fait maison, peu sucrÃ©s",
      dayOfWeek: "THURSDAY",
      mealType: 3,
      category: "GRAND",
    },
    // Vendredi - quelques repas pour d'autres catÃ©gories
    {
      id: 13,
      name: "Croissant au jambon",
      description: "Mini croissant avec jambon de dinde et salade",
      dayOfWeek: "FRIDAY",
      mealType: 1,
      category: "MOYEN",
    },
    {
      id: 14,
      name: "Fish & chips maison",
      description: "Poisson panÃ© au four avec frites de patates douces",
      dayOfWeek: "FRIDAY",
      mealType: 2,
      category: "GRAND",
    },
    {
      id: 15,
      name: "Biberon lait",
      description: "Lait maternel ou lait infantile adaptÃ©",
      dayOfWeek: "SUNDAY",
      mealType: 1,
      category: "BEBE",
    },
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
        // Simuler un dÃ©lai d'API
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Utiliser les donnÃ©es mock filtrÃ©es par catÃ©gorie
        const filteredMeals = mockMeals.filter(
          (meal) => meal.category === category
        );
        const filteredChildren = mockAllergicChildren.filter(
          (child) => child.category === category
        );

        setMenuData(filteredMeals);
        setAllergicChildren(filteredChildren);

        // Code API rÃ©el commentÃ© pour les tests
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

  const getMealData = (day, mealType) => {
    return menuData.find(
      (meal) => meal.dayOfWeek === day && meal.mealType === mealType
    );
  };

  const mealColors = {
    1: {
      light: "bg-gradient-to-tl from-orange-300 via-amber-300 to-yellow-300",
      dark: "bg-gradient-to-tl from-orange-500 via-amber-500 to-yellow-500",
    },
    2: {
      light: "bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400",
      dark: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500",
    },
    3: {
      light: "bg-gradient-to-br from-violet-400 via-purple-400 to-pink-400",
      dark: "bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500",
    },
  };

  const getMealColor = (mealType) => {
    const isDark = theme === "dark";
    return mealColors[mealType]?.[isDark ? "dark" : "light"] || "bg-gray-400";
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
                className={`flex items-center justify-between p-6 border-b ${currentColors.border} ${currentColors.card} backdrop-blur-sm flex-shrink-0`}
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
                                    // Meal exists - Show only buttons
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
                                      } shadow-lg relative group h-24 flex flex-row items-center justify-center px-8 gap-x-4`}
                                    >
                                      {/* Action buttons - Always visible */}
                                      <div className="flex flex-row justify-between gap-x-4 gap-2">
                                        <motion.button
                                          whileHover={{ scale: 1.1 }}
                                          whileTap={{ scale: 0.95 }}
                                          className="p-2 border-2 border-white/20 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
                                          title="Voir le repas"
                                        >
                                          <Eye className="size-5" />
                                        </motion.button>
                                        <motion.button
                                          whileHover={{ scale: 1.1 }}
                                          whileTap={{ scale: 0.95 }}
                                          className="p-2 border-2 border-white/20 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
                                          title="Modifier le repas"
                                        >
                                          <Edit3 className="size-5" />
                                        </motion.button>
                                        <motion.button
                                          whileHover={{ scale: 1.1 }}
                                          whileTap={{ scale: 0.95 }}
                                          className="p-2 bg-red-500/30 border border-white rounded-lg hover:bg-red-500/50 transition-colors backdrop-blur-sm"
                                          title="Supprimer le repas"
                                        >
                                          <Trash2 className="size-5" />
                                        </motion.button>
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
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Allergies Sidebar avec animations */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className={`w-80 flex-shrink-0 ${currentColors.bg} rounded-3xl shadow-2xl ${currentColors.border} border-2 flex flex-col`}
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
                    <AlertTriangle className={`w-5 h-5 ${currentColors.text.primary}`} />
                  </motion.div>
                  <h3
                    className={`font-bold text-lg ${currentColors.text.primary}`}
                  >
                    Allergies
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
                <div className="space-y-3">
                  {allergicChildren.length === 0 ? (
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
                      <p className={`text-sm ${currentColors.text.secondary}`}>
                        Aucune allergie signalÃ©e pour cette catÃ©gorie
                      </p>
                    </motion.div>
                  ) : (
                    allergicChildren.map((child, index) => (
                      <motion.div
                        key={child.id}
                        initial={{ opacity: 0, x: 20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className={`${currentColors.card} rounded-xl p-3 border ${currentColors.border} shadow-sm hover:shadow-md transition-all duration-200`}
                      >
                        <div className="flex items-start gap-3">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            className="w-8 h-8 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0"
                          >
                            <span className="text-white text-xs font-bold">
                              {child.name?.charAt(0) || "E"}
                            </span>
                          </motion.div>
                          <div className="flex-1 min-w-0">
                            <motion.h4
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.8 + index * 0.1 }}
                              className={`font-semibold ${currentColors.text.primary} text-sm mb-1`}
                            >
                              {child.name}
                            </motion.h4>
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.9 + index * 0.1 }}
                              className="flex flex-wrap gap-1"
                            >
                              {child.allergies?.map((allergy, idx) => (
                                <motion.span
                                  key={idx}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{
                                    delay: 1 + index * 0.1 + idx * 0.05,
                                  }}
                                  className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded-full"
                                >
                                  {allergy}
                                </motion.span>
                              )) || (
                                <motion.span
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 1 + index * 0.1 }}
                                  className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs rounded-full"
                                >
                                  Non spÃ©cifiÃ©
                                </motion.span>
                              )}
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UpdateMenuModal;
