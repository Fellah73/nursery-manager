import { useTheme } from "@/contexts/ThemeContext";
import { menuData } from "@/data/staticData";
import { motion } from "framer-motion";
import { Clock, Coffee, Cookie, Utensils } from "lucide-react";

const VerticalNavbar = ({ activeMenu, setActiveMenu }) => {
  const { theme } = useTheme();
  const getMenuConfig = (type) => {
    switch (type) {
      case "Breakfast":
        return {
          icon: Coffee,
          title: "Petit Déjeuner",
          time: "08:00 - 09:00",
          color: theme === "dark" ? "text-amber-400" : "text-amber-600",
        };
      case "Lunch":
        return {
          icon: Utensils,
          title: "Déjeuner",
          time: "12:00 - 13:30",
          color: theme === "dark" ? "text-emerald-400" : "text-emerald-600",
        };
      case "Gouter":
        return {
          icon: Cookie,
          title: "Goûter",
          time: "15:30 - 16:00",
          color: theme === "dark" ? "text-purple-400" : "text-purple-600",
        };
      default:
        return {
          icon: Utensils,
          title: type,
          time: "",
          color: "text-gray-600",
        };
    }
  };

  return (
    <div
      className={` w-40 md:w-80 h-[600px] flex items-center justify-center p-6 ${
        theme === "dark" ? "bg-gray-900" : "bg-pink-200"
      }`}
    >
      <div className="space-y-4">
        {menuData.map((menu, index) => {
          const config = getMenuConfig(menu.type);
          const IconComponent = config.icon;
          const isActive = activeMenu === menu.type;

            return (
            <motion.button
              key={menu.id}
              onClick={() => {
              if (activeMenu !== menu.type) {
                setActiveMenu(menu.type);
              }
              }}
              className={`w-full flex items-center justify-center p-4 rounded-2xl md:text-left transition-all duration-300  border ${
              isActive
                ? theme === "dark"
                ? "bg-gradient-to-r from-orange-50 to-amber-100 text-orange-600 shadow-lg"
                : "bg-gradient-to-r from-orange-50 to-amber-200 text-orange-800 shadow-lg"
                : theme === "dark"
                ? "bg-gray-700/30 text-white border-gray-600"
                : "bg-pink-100 text-gray-700 border-pink-300"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-center md:space-x-8">
              <div
                className={`p-3 rounded-xl border ${
                isActive
                  ? "bg-orange-200"
                  : theme === "dark"
                  ? "bg-gray-900 border-gray-700"
                  : "bg-pink-200 border border-pink-400"
                }`}
              >
                <IconComponent
                className={`size-8 md:size-10 ${
                  isActive ? "text-orange-600" : config.color
                }`}
                />
              </div>
              <div className="flex-1 hidden md:block">
                <h3 className="font-semibold text-base">{config.title}</h3>
                <div className="flex flex-row  items-center space-x-2 mt-1">
                <Clock className={`size-4 opacity-70 ${isActive ? "text-orange-600" : theme === "dark" ? "text-white" : "text-gray-800"}`} />
                <span className="text-base opacity-70">{config.time}</span>
                </div>
              </div>
              </div>
            </motion.button>
            );
        })}
      </div>
    </div>
  );
};
export default VerticalNavbar;