import { AnimatePresence, motion } from "framer-motion";
import { Baby, ChevronDown, GraduationCap } from "lucide-react";
import { useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { PiLego } from "react-icons/pi";

const categoryOptions = [
  {
    value: "BEBE",
    label: "Bébé",
    icon: Baby,
    color: "text-amber-500",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    value: "PETIT",
    label: "Petit",
    icon: PiLego,
    color: "text-blue-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    value: "MOYEN",
    label: "Moyen",
    icon: CgBoy,
    color: "text-green-500",
    bgColor: "bg-green-100 dark:bg-green-900/30",
  },
  {
    value: "GRAND",
    label: "Grand",
    icon: GraduationCap,
    color: "text-purple-500",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
];

const CustomCategorySelector = ({ value, onChange, theme, currentColors }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = categoryOptions.find(
    (option) => option.value === value
  );

  return (
    <div className="relative flex items-center justify-center">
      {/* Category Selector */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-72 pl-24 pr-4 py-4 rounded-2xl border cursor-pointer transition-all duration-300  ${
          theme === "dark" ? "bg-gray-700/50" : "bg-gray-50/50"
        } ${theme === "dark" ? "border-gray-200" : "border-pink-300"}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <BiSolidCategory
          className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.primary}`}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedOption ? (
              <>
                <selectedOption.icon
                  className={`size-8 ${
                    currentColors.category[selectedOption.value].split(" ")[1]
                  }`}
                />
                <span
                  className={`font-medium tracking-wide text-lg ${currentColors.text.primary}`}
                >
                  {selectedOption.label}
                </span>
              </>
            ) : (
              <span className={`${currentColors.text.primary}`}>
                Sélectionner une catégorie
              </span>
            )}
          </div>
          <ChevronDown
            className={`size-8 ${
              currentColors.text.primary
            } transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </motion.div>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`absolute grid grid-cols-2 overflow-x-hidden z-50 w-80 mt-48 rounded-2xl shadow-2xl border ${
              theme === "dark" ? "border-gray-200" : "border-pink-300"
            } ${
              theme === "dark" ? "bg-gray-900/95" : "bg-white/95"
            } backdrop-blur-md overflow-hidden`}
          >
            {categoryOptions.map((option) => (
              <motion.div
                key={option.value}
                whileHover={{
                  scale: 1.02,
                }}
                className={`p-4 cursor-pointer ${
                  currentColors.category[option.value].split(" ")[0]
                }  ${
                  theme === "light" && " border-[0.25px]  border-pink-200"
                }   `}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <option.icon
                    className={`w-6 h-6 ${
                      currentColors.category[option.value].split(" ")[1]
                    }`}
                  />
                  <div>
                    <div
                      className={`font-semibold text-md ${currentColors.text.primary}`}
                    >
                      {option.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomCategorySelector;
