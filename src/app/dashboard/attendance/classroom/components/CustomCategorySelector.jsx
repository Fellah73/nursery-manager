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
    color: "text-pink-500",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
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

const CustomCategorySelector = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = categoryOptions.find(
    (option) => option.value === value
  );

  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-72 pl-24 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${"border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"} ${""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <BiSolidCategory className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedOption ? (
              <>
                <selectedOption.icon
                  className={`size-8 ${selectedOption.color}`}
                />
                <span className="font-medium text-lg text-gray-800 dark:text-gray-200">
                  {selectedOption.label}
                </span>
              </>
            ) : (
              <span className="text-black">Sélectionner une catégorie</span>
            )}
          </div>
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute grid grid-cols-2 overflow-x-hidden overflow-y-auto z-50 w-full mt-72 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden"
          >
            {categoryOptions.map((option) => (
              <motion.div
                key={option.value}
                whileHover={{
                  scale: 1.02,
                }}
                className={`p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 ${option.bgColor}`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <option.icon className={`w-6 h-6 ${option.color}`} />
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-gray-200">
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
