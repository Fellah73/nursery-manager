import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  ClockAlert,
  Pointer,
  School,
  Timer,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import TimePicker from "../../classroom/components/TimePicker";
import config from "@/config/environment";

const CheckStaffTimeModal = ({
  isOpen,
  onClose,
  setIsUpdated,
  type,
  attendance,
}) => {
  const { theme } = useTheme();
  const { user: currentUser, nurserySettings } = useUser();

  const [time, setTime] = useState("");
  const [hoursPlageArray, setHoursPlageArray] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".select-container")) {
        // Fermer tous les selects ouverts
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // get time plage array
  useEffect(() => {
    if (!nurserySettings) return;
    const timeArray = [];

    // current hours
    const now = new Date();
    const currentHour = now.getHours();

    // upper bound for check-in and check-out
    const closingTime = nurserySettings.closingTime;
    const [closingHour, closingMinute] = closingTime.split(":").map(Number);

    if (type === "check In") {
      const openingTime = nurserySettings.openingTime;
      const [openingHour, openingMinute] = openingTime.split(":").map(Number);

      // from 2 hours before opening to closing hour -1
      for (
        let hour = openingHour - 2;
        hour <= Math.min(currentHour, closingHour - 1);
        hour++
      ) {
        const timeString = `${String(hour).padStart(2, "0")}`;
        timeArray.push(timeString);
      }
    } else if (type === "check Out") {
      // from one hour after check-in to 2 hours after closing
      for (
        let hour =
          parseInt(attendance.checkInTime.split("T")[1].split(":")[0]) + 1;
        hour <= Math.min(closingHour + 2, currentHour);
        hour++
      ) {
        const timeString = `${String(hour).padStart(2, "0")}`;
        timeArray.push(timeString);
      }
    }
    setHoursPlageArray(timeArray);
  }, [nurserySettings, type]);

  const handleCheckTime = async () => {
    try {
      const response = await fetch(
        `${config.apiUrl}/attendance/staff/${attendance.id}/${type
          .toLowerCase()
          .replace(" ", "-")}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            admin_id: currentUser.id,
            time: time,
          }),
        }
      );

      if (!response.ok) {
        const textResponse = await response.text();
        console.error("Server response:", textResponse);
        return;
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setIsUpdated(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setErrors({
          submit: data.message || "Erreur lors de la création de la classe",
        });
      }
    } catch (error) {
      console.error("Error updating attendance:", error);
      setErrors({ submit: "Erreur lors de la mise à jour de la présence" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      await handleCheckTime();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de la classe" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setErrors({});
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
      {/* Modal */}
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
            className={`relative w-full max-w-md max-h-[95vh] overflow-y-auto rounded-3xl shadow-2xl ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
                : "bg-gradient-to-br from-pink-100 via-pink-50 to-white"
            } border ${
              theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className={`relative p-6 border-b ${
                theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
              } overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {attendance.user.profile_picture ? (
                    <motion.img
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={attendance.user.profile_picture}
                      alt={`${attendance.user.familyName} ${attendance.user.name}`}
                      className={`w-16 h-16 rounded-full object-cover border-2 ${
                        theme === "dark" ? "border-gray-600" : "border-gray-300"
                      }`}
                    />
                  ) : (
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`size-16 rounded-full flex items-center justify-center ${
                        attendance.user.gender === "H"
                          ? "bg-blue-400"
                          : "bg-pink-300"
                      } ring-2 ring-white shadow-lg`}
                    >
                      {attendance.user.gender === "H" ? (
                        <CgBoy className={`size-10 text-white`} />
                      ) : (
                        <CgGirl className={`size-10 text-white`} />
                      )}
                    </motion.div>
                  )}

                  <div>
                    <h2
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      {type === "check In" ? (
                        <Pointer className="size-6 text-green-700" />
                      ) : (
                        <ClockAlert className="size-6 text-red-700" />
                      )}
                      {attendance.user.familyName} {attendance.user.name}
                    </h2>
                    <p
                      className={`text-lg ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      {type} time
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

            {/* Message de succès*/}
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
                        {type} time avec updaté avec succès
                      </h3>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="p-6 space-y-8">
              {!success && (
                <>
                  {/*Check In or Out Time */}
                  {hoursPlageArray.length > 0 && (
                    <div className="grid grid-cols-1 gap-8 mb-4 px-8">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <label
                          className={`block text-lg font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <Timer className="size-8" />
                          {type} time
                        </label>
                        <TimePicker
                          hoursArray={hoursPlageArray}
                          value={time}
                          onChange={setTime}
                          disabled={isLoading}
                          type={type}
                          theme={theme}
                        />
                      </motion.div>
                    </div>
                  )}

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
                    className="flex justify-center items-center gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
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

                    {
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={isLoading}
                        className={`px-8 py-4 rounded-2xl font-semibold text-base tracking-wider transition-all duration-200 ${
                          type !== "Absent" ? "bg-emerald-600" : "bg-red-500"
                        } text-white shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2`}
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
                              <School className="size-7 mr-2" />
                            </motion.div>
                            Update en cours...
                          </>
                        ) : (
                          <>
                            <Clock className="size-8 mr-2" />
                            {type === "Absent" ? "Mark Absent" : "Update Time"}
                          </>
                        )}
                      </motion.button>
                    }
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

export default CheckStaffTimeModal;
