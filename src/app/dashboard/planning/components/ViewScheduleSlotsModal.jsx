import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { categoriesColors, categoriesIcons, days } from "@/data/staticData";
import {
  Baby,
  Brush,
  Library,
  MicVocal,
  Puzzle,
  Users,
  Utensils,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { MdOutlineForest, MdStadium } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import { generateSlotTimeRanges } from "./SchedulesTiming";

const ViewScheduleSlotsModal = ({
  isOpen,
  onClose,
  currentColors,
  classroom,
}) => {
  const { user, nurserySettings } = useUser();
  const [slots, setSlots] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scheduleInfo, setScheduleInfo] = useState({
    name: "",
    startDate: "",
    endDate: "",
  });
  const [timeSlots, setTimeSlots] = useState([]);

  // Function to transform API data structure to expected slot format
  const transformApiDataToSlots = (weeklySchedule) => {
    const transformedSlots = [];

    // get slots time ranges
    const slots = generateSlotTimeRanges(nurserySettings);

    const generateTimeSlots = (slotsArray) => {
      return slotsArray.reduce((acc, slotData) => {
        const timeRange = `${slotData.startTime}-${slotData.endTime}`;
        acc[timeRange] = slotData.slot;
        return acc;
      }, {});
    };

    const timeSlotsTransformed = generateTimeSlots(slots);

    // Iterate through each day
    Object.entries(weeklySchedule.slots || {}).forEach(([dayKey, daySlots]) => {
      if (Array.isArray(daySlots)) {
        daySlots.forEach((slotData) => {
          const timeRange = `${slotData.startTime}-${slotData.endTime}`;
          const slotNumber = timeSlotsTransformed[timeRange];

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
          } else {
            console.warn(
              `No slot number found for time range ${timeRange} on day ${dayKey}`
            );
          }
        });
      } else {
        console.warn(`Expected an array for day ${dayKey}, but got:`, daySlots);
      }
    });

    return transformedSlots;
  };

  // initial fetch
  useEffect(() => {
    if (!user || !isOpen) return;

    const fetchSchedule = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3001/schedules/classroom/${classroom.id}/week?admin_id=${user.id}`,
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
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [isOpen, user, classroom.id]);

  // get time slots from nursery settings
  useEffect(() => {
    if (nurserySettings) {
      const fetchedTimeSlots = generateSlotTimeRanges(nurserySettings);
      setTimeSlots(fetchedTimeSlots);
    }
  }, [user, nurserySettings]);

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

  const currentCategories = categoriesColors[theme] || categoriesColors.light;

  const getCategoryColors = (category) => {
    return (
      currentCategories[category] ||
      "bg-gradient-to-br from-slate-300 to-gray-400"
    );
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
                {/* Table */}
                <table className="w-full border-collapse">
                  {/* Table Header */}
                  <thead className={`${currentColors.text.secondary}`}>
                    <tr>
                      <th className="w-32 p-4 text-left">
                        <div className="font-semibold text-sm uppercase tracking-wide">
                          Jour
                        </div>
                      </th>
                      {timeSlots &&
                        timeSlots.length > 0 &&
                        (timeSlots.length % 2 === 0
                          ? [1, 2].map((slotNumber, index) => (
                              <React.Fragment key={slotNumber}>
                                <th className="p-4 min-w-48">
                                  <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                                    <span>{timeSlots[index].startTime}</span>
                                    <span>{timeSlots[index].endTime}</span>
                                  </div>
                                </th>
                              </React.Fragment>
                            ))
                          : [1, 2, 3].map((slotNumber, index) => (
                              <React.Fragment key={slotNumber}>
                                <th className="p-4 min-w-48">
                                  <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                                    <span>{timeSlots[index].startTime}</span>
                                    <span>{timeSlots[index].endTime}</span>
                                  </div>
                                </th>
                              </React.Fragment>
                            )))}
                      <th className="w-12 p-2 text-center">
                        <div className="font-semibold text-base uppercase tracking-wide transform -rotate-90 whitespace-nowrap">
                          Repas
                        </div>
                      </th>
                      {timeSlots &&
                        timeSlots.length > 0 &&
                        (timeSlots.length % 2 === 0
                          ? [4, 5].map((slotNumber, index) => (
                              <React.Fragment key={slotNumber}>
                                <th className="p-4 min-w-48">
                                  <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                                    <span>
                                      {
                                        timeSlots.find(
                                          (slot) => slot.slot === slotNumber
                                        )?.startTime
                                      }
                                    </span>
                                    <span>
                                      {
                                        timeSlots.find(
                                          (slot) => slot.slot === slotNumber
                                        )?.endTime
                                      }
                                    </span>
                                  </div>
                                </th>
                              </React.Fragment>
                            ))
                          : [5, 6].map((slotNumber, index) => (
                              <React.Fragment key={slotNumber}>
                                <th className="p-4 min-w-48">
                                  <div className="flex flex-row text-lg justify-between font-semibold tracking-wide">
                                    <span>
                                      {
                                        timeSlots.find(
                                          (slot) => slot.slot === slotNumber
                                        )?.startTime
                                      }
                                    </span>
                                    <span>
                                      {
                                        timeSlots.find(
                                          (slot) => slot.slot === slotNumber
                                        )?.endTime
                                      }
                                    </span>
                                  </div>
                                </th>
                              </React.Fragment>
                            )))}
                    </tr>
                  </thead>

                  {/* Table Body */}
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
                        {timeSlots &&
                          timeSlots.length > 0 &&
                          (timeSlots.length % 2 === 0
                            ? [1, 2, 4, 5].map((slotNumber, index) => (
                                <React.Fragment key={slotNumber}>
                                  {/* Colonne Repas après le créneau 2 */}
                                  {index === 3 && (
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
                                                getSlotData(day, slotNumber)
                                                  .category
                                              ),
                                              {
                                                className: "w-6 h-6",
                                              }
                                            )}
                                          </div>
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
                              ))
                            : [1, 2, 3, 5, 6].map((slotNumber, index) => (
                                <React.Fragment key={slotNumber}>
                                  {/* Colonne Repas après le créneau 2 */}
                                  {index === 3 && (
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
                                                getSlotData(day, slotNumber)
                                                  .category
                                              ),
                                              {
                                                className: "w-6 h-6",
                                              }
                                            )}
                                          </div>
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
                              )))}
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

export default ViewScheduleSlotsModal;
