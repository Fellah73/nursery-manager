import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import { Baby, GraduationCap, Pen, Puzzle } from "lucide-react";
import { useEffect, useState } from "react";
import { GiMeal } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import CategoryMenuCard from "./categoryMenuCard";
import UpdateMenuModal from "./HandleMenuModal";
import { useMenuPDF } from "./MenuPDF";
import ViewMenuModal from "./ViewMenuModal";

const MealsManagmentPage = () => {
  const { theme } = useTheme();
  const { user } = useUser();

  const [menuData, setMenuData] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const { generatePDF } = useMenuPDF();

  const handleExportPDF = async (weeklyMenu, menuInfos, category) => {
    if (!weeklyMenu) {
      console.error("No menu details available for PDF generation.");
      return;
    }
    try {
      const result = await generatePDF(weeklyMenu, category, menuInfos);
      if (result.success) {
        console.log(`PDF généré: ${result.fileName}`);
      } else {
        console.error("Erreur:", result.error);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  const fetchSelectedMenu = async (category) => {
    if (!user) return;

    try {
      const response = await fetch(
        `http://localhost:3001/menu/meals/${menuData[category][0]?.id}?admin_id=${user.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch menu details.");
      }

      const data = await response.json();
      if (!data.success) {
        console.error("Failed to fetch menu", data.message);
      } else {
        if (data.meals) {
          console.log("Fetched meals for PDF export:", data.meals);
          await handleExportPDF(data.meals, data.menuInfos, category);
        }
      }
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  };

  useEffect(() => {
    if (!user) return;
    if (!isUpdated && menuData) return;
    const fetchMenuData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/menu?admin_id=${user.id}`,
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
        if (data.success) {
          setMenuData(data.menuPeriodsByCategory);
        } else {
          console.error("Error fetching menu data:", data.message);
        }
      } catch (error) {
        console.error("Error fetching menu data:", error);
      }
    };
    if (user) {
      fetchMenuData();
    }
  }, [user, isUpdated]);

  const colors = {
    light: {
      bg: "bg-pink-200",
      card: "bg-pink-100 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
        secondary:
          "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
        danger:
          "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white",
        warning:
          "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white",
      },
      in_care: {
        little: "bg-yellow-200 text-yellow-800 border-yellow-500",
        lot: "bg-green-100 text-green-800 border-green-200",
        empty: "bg-slate-100 text-slate-800 border-slate-200",
      },
      spec: {
        BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
        PETIT: "bg-amber-100 text-amber-800 border-amber-300",
        MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
        GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
      },
      hover: "hover:shadow-xl hover:shadow-emerald-100/50",
      input:
        "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
      card: "bg-gray-900/50 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        secondary:
          "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
        danger:
          "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white",
        warning:
          "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white",
      },
      in_care: {
        little: "bg-yellow-500/40 text-yellow-300 border-yellow-700",
        lot: "bg-green-700/40 text-green-300 border-green-600",
        empty: "bg-gray-700/40 text-gray-300 border-gray-600",
      },
      spec: {
        BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
        PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
        MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
        GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    },
  };

  const currentColors = colors[theme];

  const getClassCategoryIcon = (spec) => {
    switch (spec) {
      case "BEBE":
        return Baby;
      case "PETIT":
        return Puzzle;
      case "MOYEN":
        return PiLego;
      case "GRAND":
        return GraduationCap;
      default:
        return Pen;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const categoryOrder = ["BEBE", "PETIT", "MOYEN", "GRAND"];

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`h-[2000px] ${currentColors.bg} p-6 transition-all duration-500`}
      >
        <div className="max-w-5xl md:max-w-7xl mx-auto">
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  <GiMeal
                    className={`size-10 md:size-16 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-4xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Repas
                  </h1>
                  <p
                    className={`text-xl font-semibold ${currentColors.text.secondary} mt-2`}
                  >
                    Gérez les menus par catégorie d'âge
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Grid des cartes de catégories */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
              {menuData &&
                categoryOrder.map((category, index) => {
                  const data = menuData[category];

                  return (
                    <motion.div
                      key={category}
                      variants={itemVariants}
                      custom={index}
                      whileInView={{ opacity: 1, y: 0 }}
                      initial={{ opacity: 0, y: 30 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 100,
                      }}
                    >
                      <CategoryMenuCard
                        category={category}
                        data={data}
                        currentColors={currentColors}
                        theme={theme}
                        getClassCategoryIcon={getClassCategoryIcon}
                        onView={() => setShowViewModal(true)}
                        onEdit={() => {
                          setIsUpdated(false);
                          setShowEditModal(true);
                        }}
                        onExport={async () => {
                          console.log("Exporting PDF for category:", category);
                          await fetchSelectedMenu(category);
                        }}
                        onSelect={() => setSelectedCategory(category)}
                      />
                    </motion.div>
                  );
                })}
            </div>
          </motion.div>
        </div>
      </motion.div>
      {/* Modals */}
      {showEditModal && selectedCategory && (
        <UpdateMenuModal
          periodId={
            menuData[selectedCategory]
              ? menuData[selectedCategory][0].id
              : "new"
          }
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          onSave={() => setIsUpdated(true)}
          currentColors={currentColors}
          category={selectedCategory}
        />
      )}
      {showViewModal && selectedCategory && (
        <ViewMenuModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          currentColors={currentColors}
          category={selectedCategory}
        />
      )}
    </>
  );
};

export default MealsManagmentPage;
