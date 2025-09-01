import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { days, mockSchedule } from "@/data/staticData";
import {
  Baby,
  Book,
  Brush,
  Library,
  MicVocal,
  Music,
  Palette,
  Puzzle,
  TreePine,
  Users,
  Utensils,
  Volleyball,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { MdOutlineForest, MdStadium } from "react-icons/md";
import { PiLego } from "react-icons/pi";

const ScheduleModal = ({
  isOpen,
  onClose,
  currentColors,
  classroom,
  schedule,
}) => {
  const { user } = useUser();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scheduleInfo, setScheduleInfo] = useState({
    name: "",
    startDate: "",
    endDate: "",
  });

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
          setSlots(mockSchedule); // Fallback to mock data
        } else {
          console.log("Fetched schedule:", data.weeklySchedule);
          // Transform API data to match expected format
          const transformedSlots = transformApiDataToSlots(data.weeklySchedule);
          setSlots(transformedSlots);
          setScheduleInfo({
            name: data.weeklySchedule.name || "Emploi du temps",
            startDate: data.weeklySchedule.startDate || "",
            endDate: data.weeklySchedule.endDate || "",
          });
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
        setSlots(mockSchedule); // Fallback to mock data
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [isOpen, user, classroom.id]);

  // Function to transform API data structure to expected slot format
  const transformApiDataToSlots = (weeklySchedule) => {
    const transformedSlots = [];

    // Map time ranges to slot numbers
    const timeSlots = {
      "08:30-10:00": 1,
      "10:15-11:45": 2,
      "14:00-15:30": 4,
      "15:45-17:15": 5,
    };

    // Iterate through each day
    Object.entries(weeklySchedule.slots || {}).forEach(([dayKey, daySlots]) => {
      if (Array.isArray(daySlots)) {
        daySlots.forEach((slotData) => {
          const timeRange = `${slotData.startTime}-${slotData.endTime}`;
          const slotNumber = timeSlots[timeRange];

          if (slotNumber) {
            transformedSlots.push({
              day: dayKey,
              slot: slotNumber,
              subject: slotData.activity || "Activité",
              location: slotData.location || "Salle",
              category: slotData.category,
              id: slotData.id,
              startTime: slotData.startTime,
              endTime: slotData.endTime,
            });
          }
        });
      }
    });

    return transformedSlots;
  };

  const getClassRoomCategoryIcon = (category) => {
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

  const ClassRoomIcon = getClassRoomCategoryIcon(classroom.category);

  const { theme } = useTheme();

  const getSlotData = (day, slot) => {
    return slots.find((item) => item.day === day && item.slot === slot);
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
    FRIDAY: "Vendredi",
    SATURDAY: "Samedi",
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

  const generateNicerDate = (dateString) => {
    if (!dateString) return "Prochaine Année";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div
          className={`relative ${currentColors.bg} rounded-3xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden ${currentColors.border} border-2`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between p-6 border-b border-gray-700/50 ${currentColors.card} backdrop-blur-sm`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                <ClassRoomIcon className={`w-6 h-6 text-white`} />
              </div>
              <div>
                <h2
                  className={`text-2xl font-bold ${currentColors.text.primary} mb-1`}
                >
                  {classroom.name} - {classroom.category}
                </h2>
                <p
                  className={`text-xl ${currentColors.text.primary} opacity-90`}
                >
                  <span className={`${currentColors.text.primary} text-xl mr-2 tracking-wider font-bold`}>{scheduleInfo.name}</span>
                  {scheduleInfo.startDate || scheduleInfo.endDate ? (
                    <>
                      {generateNicerDate(scheduleInfo.startDate)} -{" "}
                      {generateNicerDate(scheduleInfo.endDate)}
                    </>
                  ) : (
                    "Dates non spécifiées"
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`w-10 h-10 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 border-2 ${currentColors.border} hover:scale-105`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-auto max-h-[calc(90vh-140px)]">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className={`${currentColors.text.secondary} `}>
                    <tr>
                      <th className="w-32 p-4 text-left">
                        <div className="font-semibold  text-sm uppercase tracking-wide">
                          Jour
                        </div>
                      </th>
                      <th className="p-4 min-w-48">
                        <div className="flex flex-row text-lg justify-between font-semibold  tracking-wide">
                          <span>08:30</span>
                          <span>10:00</span>
                        </div>
                      </th>
                      <th className="p-4 min-w-48">
                        <div className="flex flex-row text-lg justify-between font-semibold  tracking-wide">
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
                  <tbody>
                    {days.map((day, dayIndex) => (
                      <tr
                        key={dayIndex}
                        className="border-t border-gray-700/30"
                      >
                        {/* Jour */}
                        <td className="p-4">
                          <div
                            className={`font-medium ${currentColors.text.secondary}`}
                          >
                            {getDayLabel(day)}
                          </div>
                        </td>

                        {/* Créneaux */}
                        {[1, 2, 4, 5].map((slotNumber, index) => (
                          <React.Fragment key={slotNumber}>
                            {/* Colonne Repas après le créneau 2 */}
                            {index === 2 && (
                              <td className="p-2">
                                <div className="h-20 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow-md border border-white/10">
                                  <Utensils className="w-5 h-5 text-white" />
                                </div>
                              </td>
                            )}

                            <td className="px-1">
                              {getSlotData(day, slotNumber) ? (
                                <div
                                  className={`${getCategoryColors(
                                    getSlotData(day, slotNumber).category
                                  )} rounded-lg p-3 ${
                                    theme === "dark"
                                      ? "text-gray-700"
                                      : "text-white"
                                  }`}
                                >
                                  <div className="relative flex items-center gap-4">
                                    <div className=" rounded-2xl p-3 flex-shrink-0 shadow-inner">
                                      {React.createElement(
                                        getCategoryIcon(
                                          getSlotData(day, slotNumber).category
                                        ),
                                        {
                                          className: "w-6 h-6",
                                        }
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h3 className="font-bold text-base mb-2 truncate leading-tight">
                                        {getSlotData(day, slotNumber).subject}
                                      </h3>
                                      <div className="flex items-center gap-2 text-sm opacity-95">
                                        {React.createElement(
                                          getSlotIcon(
                                            getSlotData(day, slotNumber)
                                              .category
                                          ),
                                          {
                                            className: "size-4 flex-shrink-0",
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
                                  </div>
                                </div>
                              ) : (
                                <div className="h-20 bg-gray-800/30 rounded-2xl border-2 border-dashed border-gray-600/50 flex items-center justify-center">
                                  <span className="text-gray-500 text-xs">
                                    Libre
                                  </span>
                                </div>
                              )}
                            </td>
                          </React.Fragment>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;
