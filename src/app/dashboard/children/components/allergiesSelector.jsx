import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Apple,
  Bean,
  Bug,
  Cat,
  ChevronDown,
  Dog,
  Droplets,
  Egg,
  Feather,
  Fish,
  Leaf,
  Milk,
  Nut,
  PaintRoller,
  Pill,
  Shrimp,
  SoapDispenserDroplet,
  Stethoscope,
  Tornado,
  Wheat,
  X,
  Zap,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { GiPollenDust } from "react-icons/gi";
import { TbBrandPeanut } from "react-icons/tb";

const AllergySelector = ({ setChildData }) => {
  const { theme } = useTheme();
  const [selectedAllergies, setSelectedAllergies] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedAllergy, setSelectedAllergy] = useState("");

  useEffect(() => {
    addAllergy();
  }, [selectedAllergy]);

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
      },
      input:
        "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
      allergyTag: "bg-red-100 border-red-300 text-red-800",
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
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
      allergyTag: "bg-red-900/40 border-red-700 text-red-300",
    },
  };

  const currentColors = colors[theme];

  const allergyData = {
    alimentaires: {
      label: "Allergies alimentaires",
      icon: Apple,
      color: "text-red-500",
      allergies: [
        { name: "Lait de vache", icon: Milk },
        { name: "Œufs", icon: Egg },
        { name: "Arachides", icon: TbBrandPeanut },
        { name: "Fruits à coque", icon: Nut },
        { name: "Poisson", icon: Fish },
        { name: "Fruits de mer / crustacés", icon: Shrimp },
        { name: "Soja", icon: Bean },
        { name: "Blé / gluten", icon: Wheat },
        { name: "Sésame", icon: Leaf },
      ],
    },
    respiratoires: {
      label: "Allergies respiratoires",
      icon: Tornado,
      color: "text-blue-500",
      allergies: [
        { name: "Pollen", icon: GiPollenDust },
        { name: "Acariens", icon: Bug },
        { name: "Moisissures", icon: Droplets },
        { name: "Poils de chat", icon: Cat },
        { name: "Poils de chien", icon: Dog },
        { name: "Plumes", icon: Feather },
      ],
    },
    medicamenteuses: {
      label: "Allergies médicamenteuses",
      icon: Pill,
      color: "text-purple-500",
      allergies: [
        { name: "Pénicilline", icon: Stethoscope },
        { name: "Amoxicilline", icon: Stethoscope },
        { name: "Aspirine", icon: Pill },
        { name: "Ibuprofène", icon: Pill },
        { name: "Sulfamides", icon: Stethoscope },
      ],
    },
    contact: {
      label: "Allergies de contact / environnement",
      icon: Droplets,
      color: "text-green-500",
      allergies: [
        { name: "Latex", icon: Zap },
        { name: "Nickel", icon: Zap },
        { name: "Savons / gels douche parfumés", icon: SoapDispenserDroplet },
        { name: "Peintures", icon: PaintRoller },
      ],
    },
  };

  const addAllergy = () => {
    if (selectedCategory && selectedAllergy) {
      const allergyObj = {
        category: selectedCategory,
        categoryLabel: allergyData[selectedCategory].label,
        name: selectedAllergy,
        icon:
          allergyData[selectedCategory].allergies.find(
            (a) => a.name === selectedAllergy
          )?.icon || AlertTriangle,
        color: allergyData[selectedCategory].color,
      };

      if (
        !selectedAllergies.find(
          (a) => a.category === selectedCategory && a.name === selectedAllergy
        )
      ) {
        setSelectedAllergies([...selectedAllergies, allergyObj]);
        setChildData((prevData) => ({
          ...prevData,
          allergies: [
            ...(prevData.allergies || []),
            {
              name: selectedAllergy,
              category: selectedCategory,
            },
          ],
        }));
      }

      setSelectedCategory("");
      setSelectedAllergy("");
    }
  };

  const removeAllergy = (index) => {
    setSelectedAllergies(selectedAllergies.filter((_, i) => i !== index));
    setChildData((prevData) => {
      const allergyToRemove = selectedAllergies[index];
      const updatedAllergies = prevData.allergies.filter(
        (allergy) =>
          !(
            allergy.name === allergyToRemove.name &&
            allergy.category === allergyToRemove.category
          )
      );
      return { ...prevData, allergies: updatedAllergies };
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${currentColors.card} ${currentColors.border} border rounded-2xl  max-w-md p-4`}
    >
      <div className="flex items-center space-x-3 mb-4">
        <h2 className={`text-lg font-bold ${currentColors.text.primary}`}>
          Allergies
        </h2>
      </div>

      {/* Selected Allergies Tags */}
      <AnimatePresence>
        {selectedAllergies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <p
              className={`text-sm font-medium ${currentColors.text.secondary} mb-3`}
            >
              Allergies sélectionnées :
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedAllergies.map((allergy, index) => {
                const IconComponent = allergy.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-xl border ${currentColors.allergyTag} shadow-sm`}
                  >
                    <IconComponent className={`size-4 ${allergy.color}`} />
                    <span className="text-sm font-medium">{allergy.name}</span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeAllergy(index)}
                      className="ml-1 hover:bg-red-200 rounded-full p-1 transition-colors"
                    >
                      <X className="size-3" />
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nested Selects */}
      <div className="flex flex-col gap-4 mb-4">
        {/* Category Select */}
        <div className="relative">
          <label
            className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}
          >
            Type d'allergie
          </label>
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedAllergy("");
              }}
              className={`w-full pl-4 pr-10 py-2.5 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 appearance-none cursor-pointer text-sm`}
            >
              <option value="">Sélectionner un type</option>
              {Object.entries(allergyData).map(([key, category]) => {
                const IconComponent = category.icon;
                return (
                  <option key={key} value={key}>
                    {category.label}
                  </option>
                );
              })}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <ChevronDown
                className={`size-5 ${currentColors.text.secondary}`}
              />
            </div>
            {selectedCategory && (
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2 pointer-events-none">
                {React.createElement(allergyData[selectedCategory].icon, {
                  className: `size-5 ${allergyData[selectedCategory].color} mr-2`,
                })}
              </div>
            )}
          </div>
        </div>

        {/* Allergy Select */}
        <div className="relative">
          <label
            className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}
          >
            Allergie spécifique
          </label>
          <div className="relative">
            <select
              value={selectedAllergy}
              onChange={(e) => setSelectedAllergy(e.target.value)}
              disabled={!selectedCategory}
              className={`w-full pl-4 pr-10 py-2.5 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm`}
            >
              <option value="">
                {selectedCategory
                  ? "Sélectionner une allergie"
                  : "Choisissez d'abord un type"}
              </option>
              {selectedCategory &&
                allergyData[selectedCategory].allergies.map(
                  (allergy, index) => (
                    <option key={index} value={allergy.name}>
                      {allergy.name}
                    </option>
                  )
                )}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <ChevronDown
                className={`size-5 ${currentColors.text.secondary}`}
              />
            </div>
            {selectedAllergy && selectedCategory && (
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2 pointer-events-none">
                {React.createElement(
                  allergyData[selectedCategory].allergies.find(
                    (a) => a.name === selectedAllergy
                  )?.icon || AlertTriangle,
                  { className: `size-5 ${allergyData[selectedCategory].color}` }
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AllergySelector;
