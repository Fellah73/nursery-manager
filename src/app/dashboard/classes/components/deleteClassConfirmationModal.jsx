import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
    AlertTriangle,
    Baby,
    CheckCircle,
    Clock,
    School,
    Shield,
    Trash2,
    Users,
    X
} from "lucide-react";
import { useState } from "react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";

const DeleteClassRoomModal = ({ isOpen, onClose, classroom, setIsUpdated }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Animation variants
  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: -15,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        duration: 0.6,
        bounce: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: 15,
      transition: {
        duration: 0.4,
        ease: "easeInOut",
      },
    },
  };

  const warningIconVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        duration: 0.8,
        bounce: 0.6,
        delay: 0.2,
      },
    },
    pulse: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3001/classes/${classroom.id}?admin_id=${currentUser.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setIsUpdated(true);

        setTimeout(() => {
          handleClose();
        }, 2000);
      } else {
        console.error(
          "Suppression échouée:",
          data.message || "Erreur inconnue"
        );
      }
    } catch (error) {
      console.error("Error deleting classroom:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    onClose();
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "BEBE":
        return Baby;
      case "PETIT":
        return PiLego;
      case "MOYEN":
        return CgBoy;
      case "GRAND":
        return GiGraduateCap;
      default:
        return Users;
    }
  };

  const CategoryIcon = getCategoryIcon(classroom.category);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`relative w-full max-w-2xl rounded-3xl shadow-2xl border-2 overflow-hidden ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900 border-red-500/30"
                : "bg-gradient-to-r from-red-300 via-red-100 to-white border-red-200/50"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-orange-500 to-red-600 animate-pulse"></div>
            </div>

            {/* Header avec icône d'avertissement */}
            <div
              className={`relative p-6 border-b ${
                theme === "dark" ? "border-red-500/30" : "border-red-200/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div
                    variants={warningIconVariants}
                    initial="initial"
                    animate={["animate", "pulse"]}
                    className="relative"
                  >
                    <div
                      className={`p-4 rounded-2xl ${
                        theme === "dark"
                          ? "bg-gradient-to-r from-red-600 to-orange-600"
                          : "bg-gradient-to-r from-red-500 to-orange-500"
                      } shadow-lg`}
                    >
                      <AlertTriangle className="w-8 h-8 text-white" />
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-2xl bg-red-500/30"
                    />
                  </motion.div>
                  <div>
                    <motion.h2
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      custom={0}
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      Confirmation de Suppression
                    </motion.h2>
                    <motion.p
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      custom={1}
                      className={`text-lg ${
                        theme === "dark" ? "text-red-300" : "text-red-600"
                      } font-semibold`}
                    >
                      Cette action est irréversible !
                    </motion.p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  disabled={isLoading}
                  className={`p-3 rounded-2xl transition-all duration-200 ${
                    theme === "dark"
                      ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      : "bg-red-400 hover:bg-red-500 text-white"
                  } `}
                >
                  <X className="size-7" />
                </motion.button>
              </div>
            </div>

            {/* Message de succès */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0, scale: 0.8 }}
                  animate={{ opacity: 1, height: "auto", scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.8 }}
                  className="mx-6 mt-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-300 dark:border-emerald-600"
                >
                  <div className="flex items-center space-x-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
                    >
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                        Classe supprimée avec succès ! ✅
                      </h3>
                      <p className="text-emerald-600 dark:text-emerald-300">
                        La classe "{classroom.name}" a été définitivement
                        supprimée.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contenu principal */}
            {!success && (
              <div className="p-6 space-y-6">
                {/* Informations de la classe */}
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  custom={2}
                  className={`p-6 rounded-2xl border-2 ${
                    theme === "dark"
                      ? "bg-gray-800/50 border-gray-600"
                      : "bg-pink-50 border-gray-200"
                  }`}
                >
                  <h3
                    className={`text-lg font-bold mb-4 ${
                      theme === "dark" ? "text-white" : "text-gray-900"
                    } flex items-center gap-2`}
                  >
                    <School className="size-5 md:size-8 text-emerald-700" />
                    Informations de la Classe
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {classroom.category && (
                          <CategoryIcon className="size-8 text-yellow-500" />
                        )}
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Nom de la classe
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {classroom.name}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {classroom.teacher.profile_picture ? (
                          <img
                            src={classroom.teacher.profile_picture}
                            alt={`${classroom.teacher.name} ${classroom.teacher.family_name}`}
                            className="size-12 rounded-full object-cover"
                          />
                        ) : (
                          <Shield className="size-10 text-purple-500" />
                        )}
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Enseignant
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {classroom.teacher
                              ? `${classroom.teacher.name} ${classroom.teacher.family_name}`
                              : "Non assigné"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Message d'avertissement */}
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  custom={3}
                  className={`p-6 rounded-2xl border-2 ${
                    theme === "dark"
                      ? "bg-red-900/30 border-red-500/50"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <AlertTriangle className="w-6 h-6 text-red-500 mt-1" />
                    </motion.div>
                    <div>
                      <h4
                        className={`font-bold text-lg mb-2 ${
                          theme === "dark" ? "text-red-300" : "text-red-700"
                        }`}
                      >
                        Attention - Action Définitive
                      </h4>
                      <div
                        className={`space-y-2 ${
                          theme === "dark" ? "text-red-200" : "text-red-600"
                        }`}
                      >
                        <p className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Cette suppression est <strong>irréversible</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Boutons d'action */}
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  custom={5}
                  className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClose}
                    disabled={isLoading}
                    className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-200 ${
                      theme === "dark"
                        ? "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300"
                    } disabled:opacity-50 flex items-center gap-2`}
                  >
                    <X className="w-5 h-5" />
                    Annuler
                  </motion.button>

                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#dc2626",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDelete}
                    className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-200
                         flex items-center gap-2
                          bg-gradient-to-r from-red-400 to-red-500 hover:from-red-700 hover:to-red-800 text-white 
                          shadow-lg hover:shadow-xl hover:cursor-pointer`}
                  >
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.div>
                        Suppression...
                      </>
                    ) : (
                      <>
                        <Trash2 className="w-5 h-5" />
                        Supprimer Définitivement
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeleteClassRoomModal;
