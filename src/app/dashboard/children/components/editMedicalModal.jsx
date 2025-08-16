import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  Plus,
  Rows4,
  Save,
  Scroll,
  Stethoscope,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const EditMedicalModal = ({
  isOpen,
  onClose,
  childData,
  setChildData,
  type = "notes", // "notes", "special_needs", "medical_info"
}) => {
  const { theme } = useTheme();

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (childData && isOpen) {
      let initialItems = [];

      if (type === "notes" && childData.notes) {
        initialItems = childData.notes.split(",").filter((item) => item.trim());
      } else if (type === "special_needs" && childData.special_needs) {
        initialItems = childData.special_needs
          .split(",")
          .filter((item) => item.trim());
      } else if (type === "medical_info" && childData.medical_info) {
        initialItems = childData.medical_info
          .split(",")
          .filter((item) => item.trim());
      }

      setItems(initialItems);
      setNewItem("");
      setSelectedCategory("");
      setSuccess(false);
    }
  }, [childData, isOpen, type]);

  const colors = {
    light: {
      bg: "bg-black/50",
      modal: "bg-pink-100 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
        error: "text-red-600",
        success: "text-emerald-600",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
        secondary:
          "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
        save: "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
        add: "bg-blue-500 hover:bg-blue-600 text-white",
        remove: "bg-red-500 hover:bg-red-600 text-white",
      },
      input:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      select:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      itemCard: "bg-white/70 border-gray-200 hover:bg-white/90",
      itemCardMedical: "bg-red-50 border-red-200",
    },
    dark: {
      bg: "bg-black/70",
      modal: "bg-gray-900/95 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
        error: "text-red-400",
        success: "text-emerald-400",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        secondary:
          "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
        save: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        add: "bg-blue-600 hover:bg-blue-700 text-white",
        remove: "bg-red-600 hover:bg-red-700 text-white",
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      select:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      itemCard: "bg-gray-800/70 border-gray-600 hover:bg-gray-700/70",
      itemCardMedical: "bg-red-900/30 border-red-700",
    },
  };

  const currentColors = colors[theme];

  const getModalConfig = () => {
    switch (type) {
      case "notes":
        return {
          title: "Modifier les Notes",
          icon: <Scroll className="w-6 h-6 text-fuchsia-600" />,
          placeholder: "Ajouter une note...",
          emptyMessage: "Aucune note ajoutée",
        };
      case "special_needs":
        return {
          title: "Modifier les Besoins Spéciaux",
          icon: <Rows4 className="w-6 h-6 text-emerald-600" />,
          placeholder: "Ajouter un besoin spécial...",
          emptyMessage: "Aucun besoin spécial spécifié",
        };
      case "medical_info":
        return {
          title: "Modifier les Maladies",
          icon: <Stethoscope className="w-6 h-6 text-violet-600" />,
          placeholder: "Ajouter une allergie/maladie...",
          emptyMessage: "Aucune allergie/maladie répertoriée",
        };
      default:
        return {
          title: "Modifier les Informations",
          icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
          placeholder: "Ajouter une information...",
          emptyMessage: "Aucune information",
        };
    }
  };

  const addItem = () => {
    if (!newItem.trim()) return;

    if (type === "maladies") {
      if (!selectedCategory) {
        alert("Veuillez sélectionner une catégorie");
        return;
      }

      const newMedicalItem = {
        category: selectedCategory,
        name: newItem.trim(),
      };

      setItems((prev) => [...prev, newMedicalItem]);
    } else {
      setItems((prev) => [...prev, newItem.trim()]);
    }

    setNewItem("");
    setSelectedCategory("");
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  };

  const onSave = async (updateData) => {
    try {
      const response = await fetch(
        `http://localhost:3001/children/${childData.id}/${type}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            [type]: updateData[type],
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour des données");
      }
      const data = await response.json();
      if (data.success) {
        setChildData((prev) => ({
          ...prev,
          [type]: updateData[type],
        }));

        setTimeout(() => {
          setSuccess(true);
          setTimeout(() => {
            onClose();
          }, 1000);
        }, 1000);
      } else {
        setSuccess(false);
      }
    } catch (error) {
      console.error("Error updating contact:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const updateData = {};

      if (type === "notes") {
        updateData.notes = items.join(",");
      } else if (type === "special_needs") {
        updateData.special_needs = items.join(",");
      } else if (type === "medical_info") {
        updateData.medical_info = items.join(",");
      }
      await onSave(updateData);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    onClose();
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const config = getModalConfig();

  const getIconBackground = () => {
    if (type === "notes") {
      return theme === "dark"
        ? "bg-fuchsia-900/40 border-fuchsia-700"
        : "bg-fuchsia-100 border-fuchsia-200";
    } else if (type === "special_needs") {
      return theme === "dark"
        ? "bg-emerald-900/40 border-emerald-700"
        : "bg-emerald-100 border-emerald-200";
    } else if (type === "medical_info") {
      return theme === "dark"
        ? "bg-violet-900/40 border-violet-700"
        : "bg-violet-100 border-violet-200";
    }
    return theme === "dark"
      ? "bg-blue-900/40 border-blue-700"
      : "bg-blue-100 border-blue-200";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`fixed inset-0 z-50 ${currentColors.bg} flex items-center justify-center p-4`}
          onClick={handleClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-2xl ${getIconBackground()} border`}
                  >
                    {config.icon}
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      {config.title}
                    </h2>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  disabled={isLoading}
                  className={`p-2 rounded-lg ${currentColors.button.secondary} disabled:opacity-50`}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`p-4 mx-6 mt-6 rounded-xl ${
                    theme === "dark" ? "bg-emerald-900/40" : "bg-emerald-100"
                  } border ${
                    theme === "dark"
                      ? "border-emerald-700"
                      : "border-emerald-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle
                      className={`w-5 h-5 ${currentColors.text.success}`}
                    />
                    <p className={`font-medium ${currentColors.text.success}`}>
                      Informations mises à jour avec succès !
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {!success && (
                <>
                  {/* Add New Item Section */}
                  <div className="space-y-4">
                    <h3
                      className={`text-lg font-semibold ${currentColors.text.primary}`}
                    >
                      Ajouter un élément
                    </h3>

                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={config.placeholder}
                        className={`flex-1 px-4 py-3 rounded-lg ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                        disabled={isLoading}
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={addItem}
                        disabled={
                          isLoading ||
                          !newItem.trim() ||
                          (type === "maladies" && !selectedCategory)
                        }
                        className={`px-4 py-3 rounded-lg ${currentColors.button.add} disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2`}
                      >
                        <Plus className="w-5 h-5" />
                        <span className="hidden sm:inline">Ajouter</span>
                      </motion.button>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-4">
                    <h3
                      className={`text-lg font-semibold ${currentColors.text.primary}`}
                    >
                      Liste actuelle ({items.length})
                    </h3>

                    {items.length === 0 ? (
                      <div
                        className={`p-6 rounded-lg ${currentColors.itemCard} border text-center`}
                      >
                        <p className={`${currentColors.text.secondary}`}>
                          {config.emptyMessage}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-3 overflow-y-auto p-4">
                        {items.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm lg:text-base font-medium ${
                              type === "medical_info"
                                ? theme === "dark"
                                  ? "bg-violet-900/30 text-violet-300 border border-violet-700/50"
                                  : "bg-violet-100 text-violet-700 border border-violet-400"
                                : type === "special_needs"
                                ? theme === "dark"
                                  ? "bg-emerald-900/30 text-emerald-300 border border-emerald-700/50"
                                  : "bg-emerald-100 text-emerald-700 border border-emerald-400"
                                : theme === "dark"
                                ? "bg-fuchsia-900/30 text-fuchsia-300 border border-fuchsia-700/50"
                                : "bg-fuchsia-100 text-fuchsia-700 border border-fuchsia-400"
                            } transition-all duration-200 hover:shadow-md`}
                          >
                            {/* Icon based on type */}
                            <div
                              className={`w-2 h-2 rounded-full ${
                                type === "medical_info"
                                  ? theme === "dark"
                                    ? "bg-violet-400"
                                    : "bg-violet-500"
                                  : type === "special_needs"
                                  ? theme === "dark"
                                    ? "bg-emerald-400"
                                    : "bg-emerald-500"
                                  : theme === "dark"
                                  ? "bg-fuchsia-400"
                                  : "bg-fuchsia-500"
                              }`}
                            ></div>

                            {/* Content */}
                            <span className="truncate max-w-[200px]">
                              {item.name || item}
                            </span>

                            {/* Remove button */}
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.8 }}
                              onClick={() => removeItem(index)}
                              disabled={isLoading}
                              className={`size-5 rounded-full flex items-center justify-center transition-colors duration-200 ${
                                type === "special_needs"
                                  ? theme === "dark"
                                    ? "hover:bg-violet-800 text-violet-300 hover:text-violet-100"
                                    : "hover:bg-violet-200 text-violet-600 hover:text-violet-800"
                                  : type === "medical_info"
                                  ? theme === "dark"
                                    ? "hover:bg-emerald-800 text-emerald-300 hover:text-emerald-100"
                                    : "hover:bg-emerald-200 text-emerald-600 hover:text-emerald-800"
                                  : theme === "dark"
                                  ? "hover:bg-fuchsia-800 text-fuchsia-300 hover:text-fuchsia-100"
                                  : "hover:bg-fuchsia-200 text-fuchsia-600 hover:text-fuchsia-800"
                              } disabled:opacity-50`}
                            >
                              <X className="size-4" />
                            </motion.button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      disabled={isLoading}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.secondary} disabled:opacity-50`}
                    >
                      Annuler
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isLoading}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.save} disabled:opacity-50 flex items-center justify-center space-x-2`}
                    >
                      {isLoading ? (
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      ) : (
                        <Save className="w-5 h-5" />
                      )}
                      <span>{isLoading ? "Sauvegarde..." : "Sauvegarder"}</span>
                    </motion.button>
                  </div>
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EditMedicalModal;
