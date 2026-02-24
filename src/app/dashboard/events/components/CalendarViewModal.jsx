import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CalendarSearch,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { DayCell, DayDetailPanel } from "./CalendarViewComponents";
import {
  DAYS_FR,
  eventsSectionColors,
  eventTypeOptions,
  modalVariants,
  MONTHS_FR,
} from "./EventsStaticData";
import ViewEventModal from "./ViewEventModal";
import config from "@/config/environment";

const buildCalendarDays = (year, month) => {
  // month: 1-12
  const firstDay = new Date(year, month - 1, 1);
  const totalDays = new Date(year, month, 0).getDate();

  // JS: 0=Sun ... 6=Sat → convert to Mon-first: Mon=0 ... Sun=6
  let startOffset = firstDay.getDay() - 1;
  if (startOffset < 0) startOffset = 6;

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  return cells;
};

const CalendarViewModal = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { user } = useUser();

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth() + 1);
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [events, setEvents] = useState([]);
  const [selectedEventDetails, setSelectedEventDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [direction, setDirection] = useState(1);

  const currentColors = eventsSectionColors[theme];
  const calendarDays = buildCalendarDays(currentYear, currentMonth);

  // fetch events according to month/year
  useEffect(() => {
    if (!user || !isOpen) return;

    const fetchEvents = async () => {
      setIsLoading(true);
      setSelectedDay(null);
      setSelectedDayEvents([]);
      try {
        const res = await fetch(
          `${config.apiUrl}/events/monthly?month=${currentMonth}&year=${currentYear}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );
        const data = await res.json();
        if (data.success) {
          setEvents(data.events || []);
        } else {
          setEvents([]);
        }
      } catch (err) {
        console.error("Error fetching calendar events:", err);
        setEvents([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [user, currentMonth, currentYear, isOpen]);

  const fetchEventDetails = async (event) => {
    try {
      const response = await fetch(`${config.apiUrl}/events/${event.id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();

      if (!data.success) {
        console.error("Error fetching events:", data.message);
      } else {
        setShowViewModal(true);
        setSelectedEventDetails(data.event);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handlePrevMonth = () => {
    setDirection(-1);
    setSelectedDay(null);
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setDirection(1);
    setSelectedDay(null);
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleDayClick = (dayEvents, day) => {
    setSelectedDay(day);
    setSelectedDayEvents(dayEvents);
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-5xl h-[95vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col
              ${
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
                  : "bg-gradient-to-br from-pink-100 via-pink-50 to-white"
              }
            `}
            >
              {/* Header */}
              <div
                className={`px-8 py-5 border-b flex items-center gap-4 flex-shrink-0 ${
                  theme === "dark" ? "border-gray-700/50" : "border-gray-300/50"
                }`}
              >
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className={`p-3 rounded-2xl shadow-lg ${
                    theme === "dark"
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-700 text-white"
                  }`}
                >
                  <Calendar className="w-7 h-7" />
                </motion.div>

                {/* Month + Year + Navigation */}
                <div className="flex-1 flex items-center gap-4">
                  {/* Previous month */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handlePrevMonth}
                    className={`p-2 rounded-xl transition-colors ${
                      theme === "dark"
                        ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                        : "bg-pink-200 hover:bg-pink-300 text-gray-700"
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>

                  {/* Month-Year */}
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={`${currentMonth}-${currentYear}`}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="min-w-[180px] text-center"
                    >
                      <h2
                        className={`text-2xl font-bold tracking-wide ${currentColors.text.primary}`}
                      >
                        {MONTHS_FR[currentMonth - 1]}{" "}
                        <span className={currentColors.text.accent}>
                          {currentYear}
                        </span>
                      </h2>
                    </motion.div>
                  </AnimatePresence>

                  {/* Next month */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleNextMonth}
                    className={`p-2 rounded-xl transition-colors ${
                      theme === "dark"
                        ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                        : "bg-pink-200 hover:bg-pink-300 text-gray-700"
                    }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>

                  {/* Today button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setDirection(0);
                      setCurrentMonth(today.getMonth() + 1);
                      setCurrentYear(today.getFullYear());
                    }}
                    className={`ml-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      theme === "dark"
                        ? "bg-emerald-800/50 text-emerald-300 border border-emerald-700 hover:bg-emerald-700/50"
                        : "bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200"
                    }`}
                  >
                    Aujourd'hui
                  </motion.button>

                  {/* Events count badge */}
                  <div
                    className={`ml-auto px-4 py-1.5 rounded-full text-sm tracking-widest font-bold border ${
                      theme === "dark"
                        ? "bg-gray-700/50 border-gray-600 text-gray-300"
                        : "bg-white/70 border-gray-200 text-gray-700"
                    }`}
                  >
                    {isLoading ? (
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        ...
                      </motion.span>
                    ) : (
                      `${events.length} événement${
                        events.length !== 1 ? "s" : ""
                      }`
                    )}
                  </div>
                </div>

                {/* Close */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className={`p-2 rounded-xl transition-colors ${
                    theme === "dark"
                      ? "hover:bg-gray-700 text-gray-400 hover:text-white"
                      : "hover:bg-pink-200 text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-hidden relative">
                <div className="h-full overflow-y-auto p-6">
                  {/* Day names row */}
                  <div className="grid grid-cols-7 gap-2 mb-3">
                    {DAYS_FR.map((d) => (
                      <div
                        key={d}
                        className={`text-center text-xs font-bold uppercase tracking-widest py-2 ${
                          d === "Sam" || d === "Dim"
                            ? theme === "dark"
                              ? "text-pink-400"
                              : "text-pink-600"
                            : currentColors.text.secondary
                        }`}
                      >
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Calendar grid */}
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={`grid-${currentMonth}-${currentYear}`}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      {isLoading ? (
                        <div className="grid grid-cols-7 gap-2">
                          {Array.from({ length: 35 }).map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ opacity: [0.3, 0.6, 0.3] }}
                              transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                delay: i * 0.02,
                              }}
                              className={`h-20 rounded-xl ${
                                theme === "dark"
                                  ? "bg-gray-700/40"
                                  : "bg-gray-200/60"
                              }`}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-7 gap-2">
                          {calendarDays.map((day, index) => (
                            <DayCell
                              key={index}
                              day={day}
                              year={currentYear}
                              month={currentMonth}
                              events={events}
                              theme={theme}
                              currentColors={currentColors}
                              today={today}
                              onDayClick={handleDayClick}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Legend */}
                  <div
                    className={`mt-6 pt-4 border-t flex flex-wrap gap-x-8 ${
                      theme === "dark"
                        ? "border-gray-700/50"
                        : "border-gray-200"
                    }`}
                  >
                    {eventTypeOptions.map((item) => {
                      const EventTypeIcon = eventTypeOptions.find(
                        (o) => o.value === item.value
                      )?.icon;
                      return (
                        <div
                          key={item.value}
                          className="flex items-center gap-2"
                        >
                          <EventTypeIcon
                            className={`size-7 ${
                              currentColors.eventType[item.value].split(" ")[1]
                            }`}
                          />
                          <span
                            className={`text-sm tracking-widest font-medium ${currentColors.text.secondary}`}
                          >
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                    <div className="flex items-center gap-2">
                      <CalendarSearch className={`size-7 text-emerald-500`} />
                      <span
                        className={`text-sm tracking-widest font-medium ${currentColors.text.secondary}`}
                      >
                        Aujourd'hui
                      </span>
                    </div>
                  </div>
                </div>

                {/* Day detail side panel */}
                <AnimatePresence>
                  {selectedDay && selectedDayEvents.length > 0 && (
                    <DayDetailPanel
                      day={selectedDay}
                      events={selectedDayEvents}
                      theme={theme}
                      currentColors={currentColors}
                      onClose={() => {
                        setSelectedDay(null);
                        setSelectedDayEvents([]);
                      }}
                      onExpand={async (ev) => {
                        await fetchEventDetails(ev);
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event View Modal */}
      {showViewModal && selectedEventDetails && (
        <ViewEventModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          event={selectedEventDetails}
        />
      )}
    </>
  );
};

export default CalendarViewModal;
