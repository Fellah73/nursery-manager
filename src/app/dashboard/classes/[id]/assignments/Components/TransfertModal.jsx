import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRightLeft,
  Baby,
  CheckCircle,
  GraduationCap,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { PiLego } from "react-icons/pi";

const ClassRoomSelect = ({
  value,
  onChange,
  error,
  disabled,
  theme,
  availableClassRooms,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClassRoom = availableClassRooms.find(
    (classRoom) => classRoom === value
  );

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed " : ""} 
         `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedClassRoom ? (
              <>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedClassRoom.name}
                  </div>
                </div>
              </>
            ) : availableClassRooms.length > 0 ? (
              <span className="text-black">
                Sélectionner une salle de classe
              </span>
            ) : (
              <span className="text-black">
                Aucune salle de classe disponible
              </span>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && availableClassRooms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden max-h-60 overflow-y-auto"
          >
            {availableClassRooms &&
              availableClassRooms.length > 0 &&
              availableClassRooms.map((classRoom) => (
                <motion.div
                  key={classRoom.id}
                  whileHover={{
                    backgroundColor: theme === "dark" ? "#374151" : "#f9fafb",
                  }}
                  className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  onClick={() => {
                    onChange(classRoom);
                    setIsOpen(false);
                  }}
                >
                  <div className="flex px-4 items-center space-x-3">
                    <div className="flex flex-col gap-y-2">
                      <div className="font-semibold text-gray-800 dark:text-gray-200">
                        {classRoom.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {classRoom.capacity} places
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

const TransfertChildModal = ({
  isOpen,
  onClose,
  setIsUpdated,
  classRoomInfo,
  assignment,
  setAssignedChildren,
}) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();

  const [classRoom, setClassRoom] = useState(null);
  const [availableClassRooms, setAvailableClassRooms] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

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

  const getClassRoomIcon = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption ? categoryOption.icon : null;
  };

  const CategoryIcon = getClassRoomIcon(classRoomInfo.category);

  // fetch available class rooms
  useEffect(() => {
    const getAvailableClassRooms = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/assignments/classes/available?admin_id=${currentUser.id}&class_id=${classRoomInfo.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        if (data.success) {
          setAvailableClassRooms(data.classes || []);
        } else {
          console.error("Failed to fetch available classrooms:", data.message);
        }
      } catch (error) {
        console.error("Error fetching available classrooms:", error);
      }
    };
    getAvailableClassRooms();
  }, [currentUser]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".select-container")) {
        // Fermer tous les selects ouverts
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (availableClassRooms.length > 0) {
      console.log("Available Classrooms:", availableClassRooms);
    }
  }, [availableClassRooms]);

  const handleTransferChild = async () => {
    if (!classRoom) {
      setErrors({ classRoom: "Veuillez sélectionner une salle de classe" });
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3001/assignments/${assignment.id}?admin_id=${currentUser.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            classroomId: classRoom.id,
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
        setAssignedChildren((prev) =>
          prev.map((child) =>
            child.id === assignment.child.id
              ? { ...child, classroomId: classRoom.id }
              : child
          )
        );
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        console.error("Failed to transfer child:", data.message);
      }
    } catch (error) {
      console.error("Error transferring child:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!classRoom) {
      setErrors({ classRoom: "Veuillez sélectionner une salle de classe" });
    }

    setIsLoading(true);
    try {
      await handleTransferChild();
    } catch (error) {
      setErrors({ submit: "Erreur lors du transfert de l'enfant" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setErrors({});
    setClassRoom(null);
    onClose();
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        duration: 0.5,
        bounce: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 50,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`relative w-full max-w-lg max-h-[95vh] overflow-y-auto rounded-3xl shadow-2xl ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
                : "bg-gradient-to-br from-pink-100 via-pink-50 to-white"
            } border ${
              theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header avec gradient animé */}
            <div
              className={`relative p-6 border-b ${
                theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
              } overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`p-4 rounded-2xl ${
                      theme === "dark"
                        ? "bg-emerald-500 text-white"
                        : "bg-emerald-700 text-gray-800"
                    } shadow-lg`}
                  >
                    <CategoryIcon className="size-10" />
                  </motion.div>
                  <div>
                    <h2
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      <Sparkles className="w-6 h-6 text-yellow-500" />
                      Transfert de l'Enfant
                    </h2>
                    <p
                      className={`text-lg ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Transférez l'enfant vers une nouvelle classe
                    </p>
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
                      : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                  } disabled:opacity-50`}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {/* Message de succès animé */}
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
                        Transfert Réussi
                      </h3>
                      <p className="text-emerald-600 dark:text-emerald-300">
                        L'enfant a été transféré avec succès vers la nouvelle
                        classe.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="p-6 space-y-8">
              {!success && (
                <>
                  <div className="flex justify-center items-center gap-8 mb-4">
                    {/* Nouvel Enseignant */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="select-container"
                    >
                      <label
                        className={`block text-sm font-bold tracking-wide mb-3 ${
                          theme === "dark" ? "text-gray-200" : "text-gray-700"
                        } flex items-center gap-2`}
                      >
                        {availableClassRooms.length > 0 ? (
                          <Plus className="size-6" />
                        ) : (
                          <Plus className="size-6 text-gray-400" />
                        )}
                        {availableClassRooms.length > 0
                          ? "Sélectionner une Salle de Classe"
                          : "Aucune Salle de Classe Disponible"}
                      </label>
                      {
                        <ClassRoomSelect
                          value={classRoom}
                          onChange={(classRoom) => setClassRoom(classRoom)}
                          error={errors.classRoom}
                          disabled={isLoading}
                          theme={theme}
                          availableClassRooms={availableClassRooms}
                        />
                      }
                    </motion.div>
                  </div>

                  {/* Erreur de soumission */}
                  {errors.submit && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-2xl bg-red-100 dark:bg-red-900/30 border-2 border-red-300 dark:border-red-600"
                    >
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-6 h-6 text-red-600" />
                        <p className="font-medium text-red-700 dark:text-red-400">
                          {errors.submit}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Boutons d'action */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      disabled={isLoading}
                      className={`px-8 py-4 text-base tracking-wider rounded-2xl font-semibold transition-all duration-200 ${
                        theme === "dark"
                          ? "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300"
                      } disabled:opacity-50 flex items-center gap-2`}
                    >
                      <X className="size-7 mr-2" />
                      Annuler
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isLoading || !classRoom}
                      className={`px-8 py-4 text-base tracking-wider rounded-2xl font-semibold transition-all duration-200 ${
                        theme === "dark"
                          ? "bg-emerald-500 hover:bg-emerald-600 text-white border border-emerald-400"
                          : "bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-500"
                      } disabled:opacity-50 flex items-center gap-2`}
                    >
                      {isLoading ? (
                        <span className="animate-spin">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <Baby className="size-7 mr-2" />
                          </motion.div>
                        </span>
                      ) : (
                        <>
                          <ArrowRightLeft className="size-7 mr-2" />
                          Transférer
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TransfertChildModal;
