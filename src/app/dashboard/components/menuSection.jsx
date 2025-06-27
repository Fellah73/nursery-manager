import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import MenuCard from "./menu/menuCard";
import VerticalNavbar from "./menu/menuNavbar";
import { imagesArray } from "@/data/staticData";
import { tr } from "date-fns/locale";

const DailyMenu = () => {
  const [activeMenu, setActiveMenu] = useState("Breakfast");
  const [menuData, setMenuData] = useState({});
  const [currentMenu, setCurrentMenu] = useState(null);
  const { theme } = useTheme();
  const { user } = useUser();
  const menuRef = useRef(true);

  useEffect(() => {
    if (!user) return;
    const getDailyMenu = async () => {
      try {
        const response = await fetch(`http://localhost:3001/menu/today`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();

        if (!data.success) {
          console.error("Failed to fetch daily menu:", data.message);
        } else {
          setMenuData(data.menus);
        }
      } catch (error) {
        console.error("Error fetching daily menu:", error);
      }
    };
    getDailyMenu();
  }, [user]);
  useEffect(() => {
    if (!menuData || !currentMenu || !menuRef.current) return;
    if (menuData) {
      const updatedMenuData = { ...menuData };

      Object.keys(imagesArray).forEach((menuType) => {
        if (updatedMenuData[menuType]) {
          updatedMenuData[menuType] = {
            ...updatedMenuData[menuType],
            image: imagesArray[menuType],
          };
        }
      });

      setMenuData(updatedMenuData);
      menuRef.current = false; // Prevent further updates
    }
  }, [menuData]);

  useEffect(() => {
    if (menuData) {
      // Convert activeMenu to uppercase to match the response keys
      const menuKey = activeMenu.toUpperCase();
      setCurrentMenu(menuData[menuKey]);
    }
  }, [menuData, activeMenu]);

  return (
    <div
      className={`min-h-screen flex ${
        theme === "dark" ? "bg-gray-900" : "bg-pink-200"
      }`}
    >
      {/* Navbar verticale */}
      <VerticalNavbar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      {/* Contenu principal */}
      <div className="flex-1 p-8 overflow-auto">
        <AnimatePresence mode="wait">
          {currentMenu && (
            <MenuCard key={currentMenu.id} menu={currentMenu} theme={theme} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DailyMenu;
