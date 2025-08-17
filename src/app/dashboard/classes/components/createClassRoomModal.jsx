import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
    AlertCircle,
    CheckCircle,
    Mars,
    School,
    User,
    UserRound,
    Users,
    Venus,
    X
} from "lucide-react";
import { useState } from "react";
import { FaGenderless } from "react-icons/fa";

import { z } from "zod";

const createUserSchema = z.object({
  name: z
    .string()
    .min(4, "Le prénom doit contenir au moins 4 caractères")
    .max(15, "Le prénom ne doit pas dépasser 15 caractères")
    .refine((value) => /^[A-Z]/.test(value), {
      message: "Le prénom doit commencer par une majuscule",
    }),
  category: z
    .string()
    .min(4, "La catégorie doit contenir au moins 4 caractères")
    .max(15, "La catégorie ne doit pas dépasser 15 caractères"),
  capacity: z
    .number()
    .min(7, "La capacité doit être d'au moins 7 élèves")
    .max(20, "La capacité ne doit pas dépasser 20 élèves"),
  teacherId: z.string().min(1, "L'ID de l'enseignant est requis"),
});

const CreateClassRoomModal = ({ isOpen, onClose, setIsUpdated }) => {
  const { theme } = useTheme();

  const [userData, setUserData] = useState({
    name: "",
    category: "",
    capacity: 0,
    teacherId: 1,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useUser();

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
        create:
          "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
      },
      input:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
      inputSuccess:
        "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500",
      select:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      selectError: "border-red-400 focus:border-red-500 focus:ring-red-500",
      uploadArea: "border-gray-300 bg-gray-50 hover:bg-gray-100",
      radioGroup: "bg-white/50 border-gray-300",
      radioOption: "bg-white border-gray-300 hover:bg-gray-50",
      radioSelected: "bg-emerald-500 border-emerald-500 text-white",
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
        create:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      inputError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
      inputSuccess:
        "border-emerald-500 focus:border-emerald-400 focus:ring-emerald-400 text-white",
      select:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      selectError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
      uploadArea: "border-gray-600 bg-gray-800/50 hover:bg-gray-700/50",
      radioGroup: "bg-gray-800/50 border-gray-600",
      radioOption: "bg-gray-700 border-gray-600 hover:bg-gray-600",
      radioSelected: "bg-emerald-600 border-emerald-500 text-white",
    },
  };

  const currentColors = colors[theme];

  const validateClassRoom = () => {
    try {
      createUserSchema.parse(userData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = {};
        error.errors.forEach((err) => {
          const field = err.path[0];
          if (!formattedErrors[field]) {
            formattedErrors[field] = err.message;
          }
        });
        setErrors(formattedErrors);
      } else {
        console.error("Validation error:", error);
        setErrors({
          submit: "Une erreur inattendue s'est produite lors de la validation",
        });
      }
      return false;
    }
  };

  const createClassRoom = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/classes?admin_id=${currentUser.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: userData.name,
            category: userData.category,
            capacity: Number(userData.capacity),
            teacherId: Number(userData.teacherId),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setIsUpdated(true);
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        setErrors({
          submit: data.message || "Erreur lors de la création de l'utilisateur",
        });
      }
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const handleSubmit = async (e) => {
    console.log("Submitting class room data:", userData);
    e.preventDefault();

    console.log("Validating class room data...");
    if (!validateClassRoom()) return;

    setIsLoading(true);

    try {
      await createClassRoom();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de la classe" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    onClose();
  };

  const getInputClassName = (field) => {
    let baseClass = `w-full pl-12 pr-4 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`;

    if (errors[field]) {
      baseClass = baseClass.replace(
        currentColors.input,
        currentColors.inputError
      );
    }

    return baseClass;
  };

  const getSelectClassName = (field) => {
    let baseClass = `w-full pl-12 pr-4 py-3 rounded-xl ${currentColors.select} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200 appearance-none`; // appearance-none to hide default arrow

    if (errors[field]) {
      baseClass = baseClass.replace(
        currentColors.select,
        currentColors.selectError
      );
    }

    return baseClass;
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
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
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-2xl ${
                      theme === "dark" ? "bg-blue-900/40" : "bg-blue-100"
                    } border ${
                      theme === "dark" ? "border-blue-700" : "border-blue-200"
                    }`}
                  >
                    <School className={`w-6 h-6 text-blue-600`} />
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      Créer une Nouvelle Classe
                    </h2>
                    <p
                      className={`text-base tracking-wide ${currentColors.text.secondary}`}
                    >
                      Remplissez les informations ci-dessous
                    </p>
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
                      classe créé avec succès !
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {!success && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="name"
                      >
                        Prénom
                      </label>
                      <div className="relative">
                        <User
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="name"
                          value={userData.name}
                          onChange={(e) =>
                            setUserData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className={getInputClassName("name")}
                          placeholder="Prénom"
                          disabled={isLoading}
                        />
                      </div>
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.name}</span>
                        </motion.p>
                      )}
                    </div>

                    {/* Family Name */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="familyName"
                      >
                        Nom de Famille
                      </label>
                      <div className="relative">
                        <UserRound
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="familyName"
                          value={userData.familyName}
                          onChange={(e) =>
                            setUserData((prev) => ({
                              ...prev,
                              familyName: e.target.value,
                            }))
                          }
                          className={getInputClassName("familyName")}
                          placeholder="Nom de famille"
                          disabled={isLoading}
                        />
                      </div>
                      {errors.familyName && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.familyName}</span>
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Gender */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="gender"
                      >
                        Genre
                      </label>
                      <div className="relative">
                        <FaGenderless
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <select
                          id="gender"
                          value={userData.gender}
                          onChange={(e) =>
                            setUserData((prev) => ({
                              ...prev,
                              gender: e.target.value,
                            }))
                          }
                          className={getSelectClassName("gender")}
                          disabled={isLoading}
                        >
                          <option value="">Sélectionner un genre</option>
                          <option value="H">Homme</option>
                          <option value="F">Femme</option>
                        </select>
                        {userData.gender === "H" ? (
                          <Mars
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : userData.gender === "F" ? (
                          <Venus
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : (
                          <Users
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        )}
                      </div>
                      {errors.gender && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.gender}</span>
                        </motion.p>
                      )}
                    </div>
                    {/* Gender */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="gender"
                      >
                        Genre
                      </label>
                      <div className="relative">
                        <FaGenderless
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <select
                          id="gender"
                          value={userData.gender}
                          onChange={(e) =>
                            setUserData((prev) => ({
                              ...prev,
                              gender: e.target.value,
                            }))
                          }
                          className={getSelectClassName("gender")}
                          disabled={isLoading}
                        >
                          <option value="">Sélectionner un genre</option>
                          <option value="H">Homme</option>
                          <option value="F">Femme</option>
                        </select>
                        {userData.gender === "H" ? (
                          <Mars
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : userData.gender === "F" ? (
                          <Venus
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : (
                          <Users
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        )}
                      </div>
                      {errors.gender && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.gender}</span>
                        </motion.p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
                  {/* General Submission Error */}
                  {errors.submit && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-red-900/40" : "bg-red-100"
                      } border ${
                        theme === "dark" ? "border-red-700" : "border-red-200"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <AlertCircle
                          className={`w-5 h-5 ${currentColors.text.error}`}
                        />
                        <p
                          className={`font-medium ${currentColors.text.error}`}
                        >
                          {errors.submit}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-4 pt-4">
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
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.create} disabled:opacity-50 flex items-center justify-center space-x-2`}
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
                        <School className="w-5 h-5" />
                      )}
                      <span>
                        {isLoading ? "Création..." : "Créer la Classe"}
                      </span>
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

export default CreateClassRoomModal;
