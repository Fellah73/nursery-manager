import { motion } from "framer-motion";
import {
  AlertCircle,
  Clock,
  Coffee,
  Cookie,
  CookingPot,
  Dessert,
  PillBottle,
  Soup,
  Utensils
} from "lucide-react";
import { FaBowlFood } from "react-icons/fa6";
const MenuCard = ({ menu, theme }) => {
  const getMenuConfig = (type) => {
    switch (type) {
      case "Breakfast":
        return {
          icon: Coffee,
          title: "Petit Déjeuner",
          time: "08:00 - 09:00",
          gradient:
            theme === "dark"
              ? "from-amber-600 via-orange-600 to-red-600"
              : "from-amber-400 via-orange-400 to-red-400",
          bgColor: theme === "dark" ? "bg-amber-900/20" : "bg-orange-200/50",
          itemColor: theme === "dark" ? "bg-orange-200" : "bg-orange-200",
          borderColor: theme === "dark" ? "border-white" : "border-orange-800",
        };
      case "Lunch":
        return {
          icon: Utensils,
          title: "Déjeuner",
          time: "12:00 - 13:30",
          gradient:
            theme === "dark"
              ? "from-yellow-600 via-amber-600 to-orange-600"
              : "from-yellow-400 via-amber-400 to-orange-400",
          bgColor: theme === "dark" ? "bg-yellow-600" : "bg-yellow-200/50",
          itemColor: theme === "dark" ? "bg-yellow-100" : "bg-yellow-100",
          borderColor: theme === "dark" ? "border-yellow-500" : "border-yellow-400",
        };
      case "Gouter":
        return {
          icon: Cookie,
          title: "Goûter",
          time: "15:30 - 16:00",
          gradient:
            theme === "dark"
              ? "from-purple-600 via-pink-600 to-rose-600"
              : "from-purple-400 via-pink-400 to-rose-400",
          bgColor: theme === "dark" ? "bg-purple-800/20" : "bg-purple-200",
          itemColor: theme === "dark" ? "bg-purple-300" : "bg-purple-100",
          borderColor: theme === "dark" ? "border-purple-500" : "border-purple-400",
        };
      default:
        return {
          icon: Utensils,
          title: type,
          time: "",
          gradient: "from-gray-400 to-gray-600",
          bgColor: "bg-gray-50",
          itemColor: "bg-gray-300",
        };
    }
  };

  const config = getMenuConfig(menu.type);
  const IconComponent = config.icon;

  const MenuItem = ({ icon: Icon, label, content, color }) => {
    if (!content) return null;

    // Check if content is a string that contains commas
    const contentItems =
      typeof content === "string" && content.includes(",")
        ? content.split(",").map((item) => item.trim())
        : [content];

    return (
      <div className={`flex items-start space-x-4 p-4 rounded-xl backdrop-blur-sm border ${config.itemColor} ${config.borderColor}`}>
      {/* Icon on the left in a fixed height container */}
      <div
        className={`p-2 rounded-lg ${color} flex items-center justify-center self-start`}
      >
        <Icon className="size-8 md:size-10 text-white" />
      </div>

      {/* Label and content in a column on the right */}
      <div className="flex-1 flex flex-col">
        <p
        className={`text-base md:text-lg font-medium mb-1 ${
          theme === "dark" ? "text-black" : "text-gray-600"
        }`}
        >
        {label}
        </p>
        {contentItems.length > 1 ? (
        <ul className="space-y-1">
          {contentItems.map((item, index) => (
          <li
            key={index}
            className={`text-base md:text-lg tracking-wider text-gray-600`}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
          ))}
        </ul>
        ) : (
        <p
          className={`text-base md:text-lg tracking-wider ${
          theme === "dark" ? "text-gray-600" : "text-gray-800"
          }`}
        >
          {content.charAt(0).toUpperCase() + content.slice(1)}
        </p>
        )}
      </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className={`overflow-hidden h-[450px] rounded-2xl shadow-xl ${
        theme === "dark" ? "bg-gray-900" : "bg-pink-200"
      } flex flex-col lg:flex-row`}
    >
      {/* Header */}
      <div
        className={`relative lg:w-1/2 h-64 lg:h-auto bg-gradient-to-r ${config.gradient}`}
      >
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Image de fond */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${menu.image})` }}
        ></div>

        {/* Contenu du header */}
        <div className="relative z-10 p-8 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {config.title}
                </h3>
                <div className="lg:flex flex-row gap-x-5 items-center text-white/90 hidden">
                  <Clock className="w-5 h-5" />
                  <span className="text-base">{config.time}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center lg:text-right hidden lg:block">
            <p className="text-white/80 text-base">{menu.day}</p>
            <p className="text-white text-xl font-semibold">{menu.date}</p>
          </div>
        </div>
      </div>

      {/* Contenu du menu */}
      <div
        className={`lg:w-1/2 p-8 ${config.bgColor} flex flex-col space-y-4 overflow-y-auto`}
      >
        {/* Menus pour Breakfast et Lunch */}
        {menu.type !== "Gouter" && (
          <>
            {menu.starter && (
              <MenuItem
                icon={Soup}
                label="Entrée"
                content={menu.starter}
                color={`${
                  menu.type === "Breakfast"
                    ? theme === "dark"
                      ? "bg-orange-500"
                      : "bg-orange-400"
                    : theme === "dark"
                    ? "bg-yellow-400"
                    : "bg-yellow-500"
                }`}
              />
            )}
            {menu.main_course && (
              <MenuItem
                icon={CookingPot}
                label="Plat Principal"
                content={menu.main_course}
                color={`${
                  menu.type === "Breakfast"
                    ? theme === "dark"
                      ? "bg-amber-500"
                      : "bg-amber-400"
                    : theme === "dark"
                    ? "bg-amber-200"
                    : "bg-amber-300"
                }`}
              />
            )}
            {menu.side_dish && (
              <MenuItem
                icon={FaBowlFood}
                label="Accompagnement"
                content={menu.side_dish}
                color={`${
                  menu.type === "Breakfast"
                    ? theme === "dark"
                      ? "bg-lime-400"
                      : "bg-lime-300"
                    : theme === "dark"
                    ? "bg-lime-400"
                    : "bg-lime-300"
                }`}
              />
            )}
            {menu.dessert && (
              <MenuItem
                icon={Dessert}
                label="Dessert"
                content={menu.dessert}
                color={`${
                  menu.type === "Breakfast"
                    ? theme === "dark"
                      ? "bg-violet-400"
                      : "bg-violet-500"
                    : theme === "dark"
                    ? "bg-violet-400"
                    : "bg-violet-500"
                }`}
              />
            )}
            {menu.drink && (
              <MenuItem
                icon={PillBottle}
                label="Boisson"
                content={menu.drink}
                color={`${
                  menu.type === "Breakfast"
                    ? theme === "dark"
                      ? "bg-blue-500"
                      : "bg-blue-400"
                    : theme === "dark"
                    ? "bg-blue-500"
                    : "bg-blue-400"
                }`}
              />
            )}
          </>
        )}

        {/* Menu pour Gouter */}
        {menu.type === "Gouter" && (
          <>
            {menu.snack && (
              <MenuItem
                icon={Cookie}
                label="Collation"
                content={menu.snack}
                color={`${theme === "dark" ? "bg-purple-400" : "bg-purple-500"}`}
              />
            )}
            {menu.drink && (
              <MenuItem
                icon={PillBottle}
                label="Boisson"
                content={menu.drink}
                color={`${theme === "dark" ? "bg-blue-500" : "bg-blue-400"}`}
              />
            )}
          </>
        )}

        {/* Note spéciale */}
        {menu.special_note && (
          <div
            className={`flex flex-col space-y-2 p-4 rounded-xl border-l-4 ${
              theme === "dark"
                ? "bg-gray-700/50 border-yellow-400 text-gray-200"
                : "bg-yellow-50 border-yellow-400 text-gray-700"
            }`}
          >
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              <p className="font-medium text-sm">Note spéciale</p>
            </div>
            <p className="text-sm opacity-90 ml-7">{menu.special_note}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MenuCard;
