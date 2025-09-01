import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { days } from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import {
  Book,
  Brush,
  Check,
  Library,
  MicVocal,
  Music,
  Palette,
  Pen,
  Puzzle,
  Save,
  TreePine,
  Utensils,
  Volleyball,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { MdOutlineForest, MdStadium } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import UpdateSlotModal from "./UpdateSlotModal";

const UpdateScheduleModal = ({
  isOpen,
  onClose,
  currentColors,
  classroom,
  schedule,
  setIsUpdated,
  type,
}) => {
  const { user } = useUser();
  const [slots, setSlots] = useState([]);
  const [updatedSlots, setUpdatedSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showUpdateSlotModal, setShowUpdateSlotModal] = useState(false);

  // Initial fetch
  useEffect(() => {
    if (!user || !isOpen) return;

    const fetchSchedule = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3001/schedules/period/${schedule.id}?admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch schedule");
        }

        const data = await response.json();
        if (!data.success) {
          console.error("Failed to fetch schedule", data.message);
        } else {
          console.log("Fetched schedule data:", data.weeklySchedule);
          const transformedSlots = transformApiDataToSlots(data.weeklySchedule);
          setSlots(transformedSlots);
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [isOpen, user, classroom.id]);

  const transformApiDataToSlots = (weeklySchedule) => {
    const transformedSlots = [];
    const timeSlots = {
      "08:30-10:00": 1,
      "10:15-11:45": 2,
      "14:00-15:30": 4,
      "15:45-17:15": 5,
    };

    Object.entries(weeklySchedule.slots || {}).forEach(([dayKey, daySlots]) => {
      if (Array.isArray(daySlots)) {
        daySlots.forEach((slotData) => {
          const timeRange = `${slotData.startTime}-${slotData.endTime}`;
          const slotNumber = timeSlots[timeRange];

          if (slotNumber) {
            transformedSlots.push({
              id: slotData.id,
              day: dayKey,
              slot: slotNumber,
              subject: slotData.activity || "Activité",
              location: slotData.location || "Salle",
              category: slotData.category,
              id: slotData.id,
              startTime: slotData.startTime,
              endTime: slotData.endTime,
            });
          } else {
            console.warn(`Unrecognized time range: ${timeRange}`);
          }
        });
      }
    });

    return transformedSlots;
  };

  const { theme } = useTheme();

  const getSlotData = (day, slot) => {
    return slots.find((item) => item.day === day && item.slot === slot);
  };

  // Check if slot is updated
  const isSlotUpdated = (day, slot) => {
    return updatedSlots.some(
      (updatedSlot) => updatedSlot.day === day && updatedSlot.slot === slot
    );
  };

  useEffect(() => {
    if (!slots) return;
    console.log("Current slots:", slots);
  }, [slots]);

  useEffect(() => {
    if (!selectedSlot) return;
    console.log("Selected slot:", selectedSlot);
  }, [selectedSlot]);

  const generateNicerDate = (dateString) => {
    if (!dateString) return "Prochaine Année";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const categoriesColors = {
    dark: {
      ART: "bg-gradient-to-br from-pink-200 via-rose-200 to-fuchsia-300 shadow-pink-300/25",
      MUSIC:
        "bg-gradient-to-br from-violet-200 via-purple-300 to-indigo-400 shadow-purple-300/25",
      SPORT:
        "bg-gradient-to-br from-emerald-200 via-green-300 to-teal-400 shadow-emerald-300/25",
      READING:
        "bg-gradient-to-br from-amber-200 via-yellow-300 to-orange-300 shadow-amber-300/25",
      SCIENCE:
        "bg-gradient-to-br from-lime-200 via-green-200 to-emerald-300 shadow-lime-300/25",
      GAME: "bg-gradient-to-br from-slate-200 via-gray-300 to-zinc-400 shadow-slate-300/25",
    },
    light: {
      ART: "bg-gradient-to-br from-pink-600 via-rose-700 to-fuchsia-800 shadow-pink-700/25",
      MUSIC:
        "bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800 shadow-purple-700/25",
      SPORT:
        "bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800 shadow-emerald-700/25",
      READING:
        "bg-gradient-to-br from-amber-600 via-yellow-700 to-orange-700 shadow-amber-700/25",
      SCIENCE:
        "bg-gradient-to-br from-lime-600 via-green-700 to-emerald-800 shadow-lime-700/25",
      GAME: "bg-gradient-to-br from-slate-600 via-gray-700 to-zinc-800 shadow-slate-700/25",
    },
  };

  const currentCategories = categoriesColors[theme] || categoriesColors.light;

  const getCategoryColors = (category) => {
    return (
      currentCategories[category] ||
      "bg-gradient-to-br from-slate-300 to-gray-400"
    );
  };

  const categoriesIcons = {
    ART: Palette,
    MUSIC: Music,
    SPORT: Volleyball,
    READING: Book,
    SCIENCE: TreePine,
    GAME: PiLego,
  };

  const slotIcons = {
    ART: Brush,
    MUSIC: MicVocal,
    SPORT: MdStadium,
    READING: Library,
    SCIENCE: MdOutlineForest,
    GAME: Puzzle,
  };

  const dayLabels = {
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
    SUNDAY: "Dimanche",
  };

  const getDayLabel = (day) => {
    return dayLabels[day] || day;
  };

  const getSlotIcon = (category) => {
    return slotIcons[category] || PiLego;
  };

  const getCategoryIcon = (category) => {
    return categoriesIcons[category] || PiLego;
  };

  const handleSlotClick = (day, slotNumber) => {
    const existingSlot = getSlotData(day, slotNumber);
    setSelectedSlot({
      day,
      slot: slotNumber,
      ...existingSlot,
    });
    setShowUpdateSlotModal(true);
  };

  const handleSlotUpdate = (updatedSlot) => {
    console.log("Updating slot:", updatedSlot);

    setUpdatedSlots((prev) => {
      return [...prev, { day: updatedSlot.day, slot: updatedSlot.slot }];
    });

    setSlots((prevSlots) => {
      const filteredSlots = prevSlots.filter(
        (slot) =>
          !(slot.day === updatedSlot.day && slot.slot === updatedSlot.slot)
      );

      if (updatedSlot.subject && updatedSlot.subject.trim() !== "") {
        return [...filteredSlots, updatedSlot];
      }

      return filteredSlots;
    });
    setShowUpdateSlotModal(false);
  };

  const handleSaveSchedule = async () => {
    setSaving(true);
    try {
      const apiSlots = slots.map((slot) => ({
        activity: slot.subject,
        location: slot.location,
        category: slot.category,
        startTime: slot.startTime,
        endTime: slot.endTime,
        dayOfWeek: slot.day,
      }));

      const payload = {
        slots: apiSlots,
      };

      console.log("Payload to be sent:", payload);

      const response = await fetch(
        `http://localhost:3001/schedules/period/${schedule.id}/slots/bulk?admin_id=${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update schedule");
      }

      const data = await response.json();

      if (!data.success) {
        console.error("Failed to update schedule", data.message);
        alert("Erreur lors de la mise à jour");
      } else {
        console.log("Schedule updated successfully:", data);

        // Animation de succès
        setSaveSuccess(true);

        // Attendre l'animation puis fermer
        setTimeout(() => {
          setIsUpdated(true);
          setSaveSuccess(false);
          setUpdatedSlots([]); // Reset updated slots
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error("Error updating schedule:", error);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (updatedSlots.length === 0) return;
    console.log("Slots marked for update:", updatedSlots);
  }, [updatedSlots]);

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <div className="flex items-center justify-center min-h-screen p-4">
          <motion.div
            className={`relative ${currentColors.bg} rounded-3xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden ${currentColors.border} border-2`}
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{
              duration: 0.4,
              type: "spring",
              damping: 25,
              stiffness: 300,
            }}
          >
            {/* Animation de succès overlay */}
            <AnimatePresence>
              {saveSuccess && (
                <motion.div
                  className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm z-10 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="bg-white/10 rounded-full p-8"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 0.2,
                      duration: 1.5,
                      type: "spring",
                      damping: 15,
                    }}
                  >
                    <Check
                      className="w-16 h-16 text-emerald-400"
                      strokeWidth={3}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div
              className={`flex items-center justify-between p-6 border-b border-gray-700/50 ${currentColors.card} backdrop-blur-sm`}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  className="size-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Pen className="w-6 h-6 text-white" />
                </motion.div>
                <div className="flex flex-col space-y-1">
                  <h2
                    className={`text-2xl font-bold ${currentColors.text.primary} mb-1`}
                  >
                    {type === "create"
                      ? "Créer l'emploi du temps"
                      : "Modifier l'emploi du temps"}
                  </h2>
                  <p className={`text-lg ${currentColors.text.secondary}`}>
                    <span
                      className={`${currentColors.text.primary} text-xl mr-2 tracking-wider font-bold`}
                    >
                      {schedule.name}
                    </span>
                    {schedule.startDate || schedule.endDate ? (
                      <>
                        {generateNicerDate(schedule.startDate)} -{" "}
                        {generateNicerDate(schedule.endDate)}
                      </>
                    ) : (
                      "Dates non spécifiées"
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={handleSaveSchedule}
                  disabled={saving || saveSuccess}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 relative overflow-hidden"
                  whileHover={{ scale: saving || saveSuccess ? 1 : 1.02 }}
                  whileTap={{ scale: saving || saveSuccess ? 1 : 0.98 }}
                >
                  <AnimatePresence mode="wait">
                    {saving ? (
                      <motion.div
                        key="saving"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex items-center gap-2"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Save className="w-4 h-4" />
                        </motion.div>
                        Sauvegarde...
                      </motion.div>
                    ) : saveSuccess ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Sauvegardé!
                      </motion.div>
                    ) : (
                      <motion.div
                        key="save"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        Sauvegarder
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className={`w-10 h-10 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 border-2 ${currentColors.border}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-auto max-h-[calc(90vh-200px)]">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <motion.div
                    className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>
              ) : (
                <motion.div
                  className="overflow-x-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <table className="w-full border-collapse">
                    {/* Table Header */}
                    <thead className={`${currentColors.text.secondary}`}>
                      <tr>
                        <th className="w-32 p-4 text-left">
                          <div className="font-semibold text-sm uppercase tracking-wide">
                            Jour
                          </div>
                        </th>
                        <th className="p-4 min-w-48">
                          <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                            <span>08:30</span>
                            <span>10:00</span>
                          </div>
                        </th>
                        <th className="p-4 min-w-48">
                          <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                            <span>10:15</span>
                            <span>11:45</span>
                          </div>
                        </th>
                        <th className="w-12 p-2 text-center">
                          <div className="font-semibold text-base uppercase tracking-wide transform -rotate-90 whitespace-nowrap">
                            Repas
                          </div>
                        </th>
                        <th className="p-4 min-w-48">
                          <div className="flex flex-row justify-between text-lg font-semibold tracking-wide">
                            <span>14:00</span>
                            <span>15:30</span>
                          </div>
                        </th>
                        <th className="p-4 text-center min-w-48">
                          <div className="flex flex-row justify-between text-lg font-semibold tracking-wide">
                            <span>15:45</span>
                            <span>17:15</span>
                          </div>
                        </th>
                      </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>
                      {/* Day Rows */}
                      {days.map((day, dayIndex) => (
                        <motion.tr
                          key={dayIndex}
                          className="border-t border-gray-700/30"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + dayIndex * 0.1 }}
                        >
                          <td className="p-4">
                            <div
                              className={`font-medium ${currentColors.text.secondary}`}
                            >
                              {getDayLabel(day)}
                            </div>
                          </td>

                          {[1, 2, 4, 5].map((slotNumber, index) => (
                            <React.Fragment key={slotNumber}>
                              {index === 2 && (
                                <td className="p-2">
                                  <motion.div
                                    className="h-20 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow-md border border-white/10"
                                    whileHover={{ scale: 1.02 }}
                                  >
                                    <Utensils className="w-5 h-5 text-white" />
                                  </motion.div>
                                </td>
                              )}

                              <td className="px-1">
                                <motion.div
                                  onClick={() =>
                                    handleSlotClick(day, slotNumber)
                                  }
                                  className="cursor-pointer relative"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  layout
                                >
                                  {getSlotData(day, slotNumber) ? (
                                    <motion.div
                                      className={`${getCategoryColors(
                                        getSlotData(day, slotNumber).category
                                      )} rounded-lg p-3 ${
                                        theme === "dark"
                                          ? "text-gray-700"
                                          : "text-white"
                                      } relative group`}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{
                                        opacity: 1,
                                        scale: 1,
                                        boxShadow: isSlotUpdated(
                                          day,
                                          slotNumber
                                        )
                                          ? "0 0 20px rgba(34, 197, 94, 0.6)"
                                          : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                      }}
                                      transition={{
                                        duration: 0.3,
                                        boxShadow: {
                                          duration: 0.8,
                                          repeat: isSlotUpdated(day, slotNumber)
                                            ? 3
                                            : 0,
                                        },
                                      }}
                                      layout
                                    >
                                      {/* Updated indicator */}
                                      <AnimatePresence>
                                        {isSlotUpdated(day, slotNumber) && (
                                          <motion.div
                                            className="absolute -top-1 -right-1 size-3 lg:size-5 bg-emerald-500 rounded-full flex items-center justify-center"
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                          >
                                            <Check
                                              className="size-2.5 lg:size-4 text-white"
                                              strokeWidth={3}
                                            />
                                          </motion.div>
                                        )}
                                      </AnimatePresence>

                                      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"></div>
                                      <div className="relative flex items-center gap-4">
                                        <motion.div
                                          className="rounded-2xl p-3 flex-shrink-0 shadow-inner"
                                          whileHover={{ rotate: 5 }}
                                          transition={{ duration: 0.2 }}
                                        >
                                          {React.createElement(
                                            getCategoryIcon(
                                              getSlotData(day, slotNumber)
                                                .category
                                            ),
                                            { className: "w-6 h-6" }
                                          )}
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                          <h3 className="font-bold text-base mb-2 truncate leading-tight">
                                            {
                                              getSlotData(day, slotNumber)
                                                .subject
                                            }
                                          </h3>
                                          <div className="flex items-center gap-2 text-sm opacity-95">
                                            {React.createElement(
                                              getSlotIcon(
                                                getSlotData(day, slotNumber)
                                                  .category
                                              ),
                                              {
                                                className:
                                                  "size-4 flex-shrink-0",
                                              }
                                            )}
                                            <span className="truncate">
                                              {
                                                getSlotData(day, slotNumber)
                                                  .location
                                              }
                                            </span>
                                          </div>
                                        </div>
                                        <div className="flex-shrink-0 mr-8">
                                          <Pen
                                            className={`size-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
                                              theme === "dark"
                                                ? "text-gray-700"
                                                : "text-white"
                                            }`}
                                          />
                                        </div>
                                      </div>
                                    </motion.div>
                                  ) : (
                                    <motion.div
                                      className="h-20 bg-gray-800/30 rounded-2xl border-2 border-dashed border-gray-600/50 flex items-center justify-center group hover:border-blue-400/50 hover:bg-blue-900/20 transition-all duration-200"
                                      whileHover={{
                                        borderColor: "rgba(59, 130, 246, 0.5)",
                                        backgroundColor:
                                          "rgba(30, 58, 138, 0.2)",
                                      }}
                                      layout
                                    >
                                      <div className="text-center">
                                        <span className="text-gray-500 text-xs block">
                                          Libre
                                        </span>
                                        <motion.span
                                          className={`${
                                            theme === "dark"
                                              ? "text-blue-400"
                                              : "text-pink-700"
                                          } text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                                          initial={{ opacity: 0 }}
                                          whileHover={{ opacity: 1 }}
                                        >
                                          Cliquer pour ajouter
                                        </motion.span>
                                      </div>
                                    </motion.div>
                                  )}
                                </motion.div>
                              </td>
                            </React.Fragment>
                          ))}
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Update Slot Modal */}
      <AnimatePresence>
        {showUpdateSlotModal && (
          <UpdateSlotModal
            isOpen={showUpdateSlotModal}
            onClose={() => setShowUpdateSlotModal(false)}
            slot={selectedSlot}
            onUpdate={handleSlotUpdate}
            currentColors={currentColors}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default UpdateScheduleModal;
