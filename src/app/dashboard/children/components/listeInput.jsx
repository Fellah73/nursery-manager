import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Heart,
  Plus,
  Stethoscope,
  StickyNote,
  X,
} from "lucide-react";
import { useState } from "react";

const ListInput = ({ type , setchildData }) => {
  const { theme } = useTheme();
  const [items, setItems] = useState([]);
  const [currentInput, setCurrentInput] = useState("");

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
      itemTag: "bg-blue-100 border-blue-300 text-blue-800",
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
      itemTag: "bg-blue-900/40 border-blue-700 text-blue-300",
    },
  };

  const currentColors = colors[theme];

  // Suggestions communes de besoins médicaux
  const suggestions = {
    Information: ["Asthme", "TDAH", "Épilepsie", "Bronchite"],
    Besoins: [
      "pompe à insuline",
      "régime alimentaire sans gluten",
      "utilisation de lunettes",
    ],
    Notes: ["aime danser", "préférences alimentaires", "activités favorites"],
  };

  const addItem = () => {
    if (currentInput.trim() && !items.includes(currentInput.trim())) {
      setItems([...items, currentInput.trim()]);
      setchildData((prevData) => ({
        ...prevData,
        [type.toLowerCase()]: [...(prevData[type.toLowerCase()] || []), currentInput.trim()],
      }));
      setCurrentInput("");
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
    setchildData((prevData) => {
      const updatedItems = prevData[type.toLowerCase()].filter(
        (_, i) => i !== index
      );
      return { ...prevData, [type.toLowerCase()]: updatedItems };
    });
  };

  const addSuggestion = (suggestion) => {
    if (!items.includes(suggestion)) {
      setItems([...items, suggestion]);
      setchildData((prevData) => ({
        ...prevData,
        [type.toLowerCase()]: [...(prevData[type.toLowerCase()] || []), suggestion],
      }));
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-4 shadow-lg max-w-md mx-auto`}
    >
      <div className="flex items-center space-x-3 mb-4">
        <div
          className={`p-2 rounded-xl ${currentColors.card} ${currentColors.border} border shadow-md`}
        >
          {type === "Information" ? (
            <Stethoscope className={`size-5 ${currentColors.text.accent}`} />
          ) : type === "Besoins" ? (
            <FileText className={`size-5 ${currentColors.text.accent}`} />
          ) : (
            <StickyNote className={`size-5 ${currentColors.text.accent}`} />
          )}
        </div>
        <h2 className={`text-xl font-bold ${currentColors.text.primary}`}>
          {type}{" "}
          {type === "Information" || type === "Besoins"
            ? "médicaux"
            : "à retenir"}
        </h2>
      </div>

      {/* Selected Items Tags */}
      <AnimatePresence>
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <p
              className={`text-sm font-medium ${currentColors.text.secondary} mb-3`}
            >
              {type} médicaux ajoutés :
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl border ${currentColors.itemTag} shadow-sm`}
                >
                  {type === "Information" ? (
                    <Heart className={`size-4 ${currentColors.text.accent}`} />
                  ) : type === "Besoins" ? (
                    <FileText
                      className={`size-4 ${currentColors.text.accent}`}
                    />
                  ) : (
                    <StickyNote
                      className={`size-4 ${currentColors.text.accent}`}
                    />
                  )}
                  <span className="text-sm font-medium">{need}</span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeItem(index)}
                    className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-1 transition-colors"
                  >
                    <X className="size-3" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Field */}
      <div className="mb-4">
        <label
          className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}
        >
          Ajouter un{" "}
          {type.toString().toLowerCase().endsWith("s")
            ? type.toString().toLowerCase().slice(0, -1)
            : type.toString().toLowerCase()}
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Ex: ${suggestions[type][0]} , ${suggestions[type][1]} , ${suggestions[type][2]} ...`}
            maxLength={50}
            className={`flex-1 px-4 py-2.5 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 text-sm`}
          />
          <motion.button
            type="button"
            onClick={addItem}
            disabled={!currentInput.trim()}
            whileHover={{ scale: currentInput.trim() ? 1.05 : 1 }}
            whileTap={{ scale: currentInput.trim() ? 0.95 : 1 }}
            className={`px-4 py-2.5 rounded-xl font-medium shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              currentInput.trim()
                ? currentColors.button.primary
                : currentColors.button.secondary
            }`}
          >
            <Plus className="size-4" />
          </motion.button>
        </div>
      </div>

      {/* Common Suggestions */}
      <div className="mb-4">
        <p
          className={`text-sm font-medium ${currentColors.text.secondary} mb-2`}
        >
          Suggestions courantes :
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestions[type]
            .filter((need) => !items.includes(need))
            .slice(0, 6)
            .map((suggestion, index) => (
              <motion.button
                type="button"
                key={index}
                onClick={() => addSuggestion(suggestion)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${currentColors.button.secondary} hover:shadow-md`}
              >
                <Plus className="size-3 inline mr-1" />
                {suggestion}
              </motion.button>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ListInput;
