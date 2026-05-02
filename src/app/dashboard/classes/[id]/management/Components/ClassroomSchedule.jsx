import config from "@/config/environment";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { Download, Timer, Utensils } from "lucide-react";
import React, { useEffect, useState } from "react";
import { MdUpdate } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import { generateSlotTimeRanges } from "../../../../planning/components/SchedulesTiming";
import {
  categoriesColors,
  categoriesIcons,
  dayLabels,
  days,
  getNiceDate,
  slotIcons,
} from "../../../components/classesStaticData";
import { useSchedulePDF } from "@/app/dashboard/planning/components/SchedulePDF";

const ClassroomSchedule = ({ currentColors, classroom }) => {
  const { user, nurserySettings, nurseryProfile } = useUser();
  const { generatePDF } = useSchedulePDF();
  const [slots, setSlots] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scheduleInfo, setScheduleInfo] = useState({
    name: "",
    startDate: "",
    endDate: "",
  });
  const [scheduleDetails, setScheduleDetails] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);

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
    if (!user) return;

    const fetchSchedule = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${config.apiUrl}/schedules/classroom/${classroom.id}/week`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch schedule");
        }

        const data = await response.json();
        if (data.success) {
          setScheduleDetails(data.weeklySchedule);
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
  }, [user, classroom.id]);

  // get time slots from nursery settings
  useEffect(() => {
    if (nurserySettings) {
      const fetchedTimeSlots = generateSlotTimeRanges(nurserySettings);
      setTimeSlots(fetchedTimeSlots);
    }
  }, [user, nurserySettings]);

  const handleExportPDF = async () => {
    if (!scheduleDetails) {
      console.error("No schedule details available for PDF generation.");
      return;
    }
    const result = await generatePDF(
      scheduleDetails,
      nurserySettings,
      nurseryProfile
    );
    if (!result.success) {
      console.error("Erreur:", result.error);
    }
  };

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

  const getDayLabel = (day) => {
    return dayLabels[day] || day;
  };

  const getSlotIcon = (category) => {
    return slotIcons[category] || PiLego;
  };

  const getCategoryIcon = (category) => {
    return categoriesIcons[category] || PiLego;
  };

  if (!slots) {
    return (
      <div className="flex items-center justify-center p-4">
        <div
          className={`relative ${currentColors.bg} rounded-3xl shadow-2xl max-w-7xl w-full overflow-hidden ${currentColors.border} border-2`}
        >
          <div className="flex flex-col items-center justify-center py-24 px-6">
            {/* Icon */}
            <div className="mb-6 p-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
              <Timer className="w-12 h-12 text-white dark:text-gray-200" />
            </div>

            {/* Title */}
            <h2
              className={`text-2xl font-bold mb-3 ${currentColors.text.primary}`}
            >
              Aucun emploi du temps
            </h2>

            {/* Description */}
            <p
              className={`text-center font-medium text-lg tracking-wider max-w-xl ${currentColors.text.secondary} mb-6`}
            >
              Cet emploi du temps n'a pas encore été configuré. <br /> Créez ou
              importez un emploi du temps pour commencer.
            </p>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-blue-500">
                <MdUpdate className="w-5 h-5 animate-spin" />
                <span>Chargement...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      <div
        className={`relative ${currentColors.bg} rounded-3xl shadow-2xl max-w-7xl w-full overflow-hidden ${currentColors.border} border-2`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-6 border-b border-gray-700/50 ${currentColors.card} backdrop-blur-sm`}
        >
          {/* Time Infos */}
          <div className="flex items-center gap-4">
            <div className="size-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Timer className={`size-10 text-white`} />
            </div>
            <div>
              <h2
                className={`text-2xl font-bold ${currentColors.text.primary} mb-1`}
              >
                {getNiceDate(scheduleInfo.startDate)} -{" "}
                {getNiceDate(scheduleInfo.endDate) === "--/--/----"
                  ? "Maintenant"
                  : getNiceDate(scheduleInfo.endDate)}
              </h2>
            </div>
          </div>

          {/* buttons section */}
          <div className="flex flex-row items-center space-x-4">
            {/* Download Button */}
            <button
              onClick={async () => await handleExportPDF()}
              className={`size-14 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 border-2 ${currentColors.border} hover:scale-105`}
            >
              <Download className="size-8" />
            </button>

            {/* Update Button */}
            <a
              href="/dashboard/planning"
              className={`size-14 ${currentColors.button.secondary} rounded-xl flex items-center justify-center transition-all duration-200 border-2 ${currentColors.border} hover:scale-105`}
            >
              <MdUpdate className="size-8" />
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-auto">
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
                    <tr key={dayIndex} className="border-t border-gray-700/30">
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
  );
};

export default ClassroomSchedule;
