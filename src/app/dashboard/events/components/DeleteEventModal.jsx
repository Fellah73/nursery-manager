import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  Calendar1,
  CheckCircle,
  MapPin,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { MdOutlineTitle } from "react-icons/md";
import {
  contentVariants,
  deleteModalVariants,
  eventTypeOptions,
  warningIconVariants,
} from "./EventsStaticData";

const DeleteEventModal = ({
  isOpen,
  currentColors,
  onClose,
  event,
  onDelete,
}) => {
  const { theme } = useTheme();

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleClose = () => {
    setSuccess(false);
    onClose();
  };

  const EventTypeIcon =
    eventTypeOptions.find((eventType) => eventType.value === event.eventType)
      ?.icon || Calendar;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 pointer-events-none bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            variants={deleteModalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`relative z-60 w-full max-w-2xl rounded-3xl shadow-2xl border-2 overflow-hidden ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900 border-red-500/30"
                : "bg-gradient-to-r from-red-300 via-red-100 to-white border-red-200/50"
            }`}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-orange-500 to-red-600 animate-pulse"></div>
            </div>

            {/* Header */}
            <div
              className={`relative p-6 border-b ${
                theme === "dark" ? "border-red-500/30" : "border-red-200/50"
              }`}
              style={{ pointerEvents: "auto" }}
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
                        Event supprimée
                      </h3>
                      <p className="text-emerald-600 dark:text-emerald-300">
                        L'événement "{event.title}" a été définitivement
                        supprimé.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Body */}
            {!success && (
              <div className="p-6 space-y-6" style={{ pointerEvents: "auto" }}>
                {/* Events Details */}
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
                    <Calendar1 className="size-5 md:size-8 text-gray-600" />
                    Informations sur l'Événement
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 space-x-8">
                    {/* Event Type */}
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {event.eventType && (
                          <EventTypeIcon
                            className={`size-8 ${
                              currentColors.eventType[event.eventType].split(
                                " "
                              )[1]
                            }`}
                          />
                        )}
                        <div>
                          <p
                            className={`text-sm tracking-wider font-bold ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Type
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {eventTypeOptions.find(
                              (type) => type.value === event.eventType
                            )?.label || "Non spécifié"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Event Title */}
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <MdOutlineTitle className="size-8 text-gray-400" />
                        <div>
                          <p
                            className={`text-sm font-bold tracking-wider ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Titre
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {event.title || "Sans titre"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Event Date */}
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Calendar className="size-8 text-green-300" />
                        <div>
                          <p
                            className={`text-sm font-bold tracking-wider ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Date
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {new Date(event.eventDate).toLocaleDateString(
                              "fr-FR",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Event Location */}
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-white"
                      } border ${
                        theme === "dark" ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="size-8 text-gray-500" />
                        <div>
                          <p
                            className={`text-sm font-bold tracking-wider ${
                              theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-600"
                            }`}
                          >
                            Lieu
                          </p>
                          <p
                            className={`font-bold ${
                              theme === "dark" ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {event.location || "Non spécifié"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Boutons d'action */}
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
                >
                  {/* Cancel Button */}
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
                    } flex items-center gap-2`}
                  >
                    <X className="w-5 h-5" />
                    Annuler
                  </motion.button>

                  {/* Delete Button */}
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#dc2626",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      onDelete();
                    }}
                    disabled={isLoading}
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

export default DeleteEventModal;
