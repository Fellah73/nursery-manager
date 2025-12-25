import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import {
  containerVariants,
  currentMealsSectionColors,
  itemVariants,
} from "@/data/staticData";
import { motion } from "framer-motion";
import { Baby, GraduationCap, Pen, Puzzle } from "lucide-react";
import { useEffect, useState } from "react";
import { GiMeal } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import CategoryMenuCard from "./categoryMenuCard";
import UpdateMenuModal from "./UpdateMenuModal";
import { useMenuPDF } from "./MenuPDF";
import ViewMenuModal from "./ViewMenuModal";

const MenusManagementPage = () => {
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
      const result = await generatePDF(weeklyMenu, category, menuInfos , 'hebdomadaire');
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

  // load all menuPeriod data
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

  const currentColors = currentMealsSectionColors[theme];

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

          {/* Categories Cards Grid */}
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
                      {/* Category Card */}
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

      {/** View Modal */}
      {showViewModal && selectedCategory && (
        <ViewMenuModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          currentColors={currentColors}
          category={selectedCategory}
        />
      )}

      {/** Edit Modal */}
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
    </>
  );
};

export default MenusManagementPage;
