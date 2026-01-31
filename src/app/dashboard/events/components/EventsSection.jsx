import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import {
  containerVariants,
  itemVariants,
  schedulesSectionColors,
} from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Edit3, Eye, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import { BsFillCalendarEventFill } from "react-icons/bs";
import { eventsStats } from "./staticData";

const EventsSection = () => {
  const { theme } = useTheme();
  const [eventPerPage, setEventPerPage] = useState(5);
  const [stats, setStats] = useState({
    total: 0,
    excursions: 0,
    special_days: 0,
    spectacles: 0,
    anniversaires: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [totalEvents, setTotalEvents] = useState(0);
  const [events, setEvents] = useState(null);
  const [filteredEvents, setFilteredEvents] = useState(null);
  const [birthCategoryFilter, setBirthCategoryFilter] = useState("all");
  const [typeEventFilter, setTypeEventFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [visiblityFilter, setVisibilityFilter] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedEventDetails, setSelectedEventDetails] = useState(null);
  const { user } = useUser();

  // initial fetch
  useEffect(() => {
    if (!user) return;
    if (!isUpdated && events) return;
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/events/period?admin_id=${user.id}&perPage=${eventPerPage}&page=${currentPage}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Error fetching events:", data.message);
        } else {
          if (data.events.length == 0) {
            setMaxReached(true);
          } else {
            setEvents(data.events);
            setFilteredEvents(data.events);
            setStats(data.metaData.stats);
            setTotalEvents(data.metaData.total);
            if (currentPage >= data.pagination.pages) {
              setMaxReached(true);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, [user, currentPage, isUpdated]);

  // filter by type, date, visibility
  useEffect(() => {
    if (!events) return;

    const filteredEvents = events.filter((event) => {
      const matchestype =
        typeEventFilter === "all" || event.eventType === typeEventFilter;

      const matchesVisibility =
        visiblityFilter === "all" ||
        event.isPublished.toString() === visiblityFilter;

      const currentMonth = new Date().getMonth();

      const matchesDate =
        dateFilter === "all" ||
        (dateFilter === "PASSE" &&
          Number(event.eventDate.split("T")[0]("-")[1]) < currentMonth) ||
        (dateFilter === "NOW" &&
          Number(event.startDate.split("T")[0]("-")[1]) === currentMonth) ||
        (dateFilter === "LATER" &&
          Number(event.startDate.split("T")[0]("-")[1]) > currentMonth);

      return matchestype && matchesVisibility && matchesDate;
    });
    setFilteredEvents(filteredEvents);
  }, [events, typeEventFilter, dateFilter, visiblityFilter]);

  // filter by birthday category (if type is birthday)
  useEffect(() => {
    if (typeEventFilter !== "BIRTHDAY") return;
    if (!events) return;

    const filteredEvents = events.filter((event) => {
      const matchesBirthCategory =
        birthCategoryFilter === "all" || event.category === birthCategoryFilter;

      return matchesBirthCategory;
    });

    setFilteredEvents(filteredEvents);
  }, [events, typeEventFilter, birthCategoryFilter]);

  const fetchSelectedEvent = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/events/classroom/${selectedEvent.classroom.id}/week?admin_id=${user.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch event");
      }

      const data = await response.json();
      if (!data.success) {
        console.error("Failed to fetch event", data.message);
      } else {
        setSelectedEventDetails(data.event);
      }
    } catch (error) {
      console.error("Error fetching event:", error);
    }
  };

  const currentColors = schedulesSectionColors[theme];

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`h-[2000px] ${currentColors.bg} p-6 transition-all duration-500`}
      >
        <div className="max-w-5xl md:max-w-7xl mx-auto">
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center justify-between">
              {/* Section Title */}
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  <BsFillCalendarEventFill
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Événements
                  </h1>
                </div>
              </div>

              {/* Calendar Event Button */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsUpdated(false);
                  setShowCreateModal(true);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl ${
                  theme === "dark" ? "bg-emerald-500" : "bg-emerald-700"
                } text-white font-medium shadow-lg flex items-center space-x-3`}
              >
                <Calendar className={`size-5 md:size-8`} />
                <span className="tracking-wider text-lg">Vue Calendrier</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 mb-8"
          >
            {filteredEvents &&
              eventsStats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover="hover"
                  className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className={`${currentColors.text.secondary} text-xl tracking-wider font-medium`}
                      >
                        {stat.label}
                      </p>
                      <p
                        className={`${currentColors.text.primary} text-2xl font-bold mt-1`}
                      >
                        {stats[stat.type] || 0}
                      </p>
                    </div>
                    <div className={`p-2 rounded-xl`}>
                      <stat.icon
                        className={`size-6 md:size-9 text-${stat.iconColor[theme]}`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>

          {/* Soonest Event & Filters */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} px-16 flex flex-row items-center justify-between border rounded-2xl p-6 shadow-lg mb-8`}
          >
            {/* Soonest Event */}
            <div className="text-start">
              <p
                className={`text-lg tracking-widest ${currentColors.text.secondary} mb-2`}
              >
                L'événement le plus proche
              </p>
              <p
                className={`text-base lg:text-lg tracking-wider ${currentColors.text.secondary} font-semibold mt-2`}
              >
                Excursion au Zoo
              </p>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
              {/* All Filters */}
              <div className="flex flex-wrap gap-x-4 items-center justify-center">
                {/* Date Filter */}
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Date d'evenements</option>
                  <option value="PASSE">Passé</option>
                  <option value="NOW">Ce mois</option>
                  <option value="SOON">Bientôt</option>
                  <option value="LATER">Plus tard</option>
                </select>

                {/* Event Type Filter */}
                <select
                  value={typeEventFilter}
                  onChange={(e) => setTypeEventFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Types d'events</option>
                  <option value="BIRTHDAY">Anniversaire</option>
                  <option value="FIELD_TRIP">Sortie</option>
                  <option value="CELEBRATION">Fête</option>
                  <option value="PERFORMANCE">Spectacle</option>
                </select>

                {/* Birthday Category Filter */}
                {typeEventFilter === "BIRTHDAY" && (
                  <select
                    value={birthCategoryFilter}
                    onChange={(e) => setBirthCategoryFilter(e.target.value)}
                    className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                  >
                    <option value="-">Catégorie d'anniversaire</option>
                    <option value="BEBE">Bébé</option>
                    <option value="PETIT">Petit</option>
                    <option value="MOYEN">Moyen</option>
                    <option value="GRAND">Grand</option>
                  </select>
                )}

                {/* Visibility Filter */}
                <select
                  value={visiblityFilter}
                  onChange={(e) => setVisibilityFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Visibilité</option>
                  <option value="true">Publié</option>
                  <option value="false">Non Publié</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Events Part */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg overflow-hidden`}
          >
            <div className="overflow-x-auto">
              {/* Events Table */}
              <table className="w-full">
                {/* Table Header */}
                <thead
                  className={`text-base tracking-wider ${
                    theme === "dark" ? "bg-gray-700/50" : "bg-gray-50/50"
                  } border-b ${
                    theme === "dark" ? "border-gray-200" : "border-pink-300"
                  }`}
                >
                  <tr>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Type
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Titre
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Date
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Location
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Enfant
                    </th>
                    <th
                      className={`px-6 py-4 text-right font-semibold ${currentColors.text.primary}`}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                {/* Table Body */}
                <tbody
                  className={`divide-y  ${
                    theme === "dark" ? "divide-gray-200" : "divide-pink-300"
                  }
                border-y ${
                  theme === "dark" ? "border-gray-200" : "border-pink-300"
                }`}
                >
                  <AnimatePresence>
                    {filteredEvents &&
                      filteredEvents.map((event, index) => {
                        const actionButtons = [
                          { icon: Eye, title: "Voir" },
                          { icon: Edit3, title: "Modifier" },
                        ];

                        return (
                          <motion.tr
                            key={event.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.05,
                            }}
                            className={`${currentColors.hover} transition-all duration-200 cursor-pointer`}
                          >
                            {/* Event Type */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg`}
                                  >
                                    {event.eventType}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Event title */}
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-start pl-8 space-x-5">
                                <span
                                  className={`font-semibold text-lg tracking-wide hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {event.title}
                                </span>
                              </div>
                            </td>

                            {/* Event Date */}
                            <td className="px-6 py-4">
                              <p
                                className={`text-lg tracking-wider ${currentColors.text.primary}`}
                              >
                                {new Date(event.eventDate).toLocaleDateString(
                                  "fr-FR",
                                  {
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                              </p>
                            </td>

                            {/* Event Location */}
                            <td className="px-6 py-4">
                              <p
                                className={`text-lg tracking-wider ${currentColors.text.primary}`}
                              >
                                {event.location}
                              </p>
                            </td>

                            {/* Event Child */}
                            {event.eventType === "BIRTHDAY" ? (
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-4">
                                  <div className="relative hidden lg:block">
                                    {event.child.profile_picture ? (
                                      <img
                                        src={event.child.profile_picture}
                                        alt={`${event.child.full_name}`}
                                        className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                      />
                                    ) : (
                                      <div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                          event.child.gender === "H"
                                            ? "bg-blue-400"
                                            : "bg-pink-400"
                                        } ring-2 ring-white shadow-lg`}
                                      >
                                        <GraduationCap
                                          className={`w-6 h-6 text-white`}
                                        />
                                      </div>
                                    )}
                                    <div
                                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                        event.child.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-500"
                                      }`}
                                    />
                                  </div>
                                  <div>
                                    <p
                                      className={`font-semibold ${currentColors.text.primary}`}
                                    >
                                      {event.child.full_name}
                                    </p>
                                  </div>
                                </div>
                              </td>
                            ) : (
                              <td className="px-6 py-4">
                                <p
                                  className={`font-semibold ${currentColors.text.primary}`}
                                >
                                  toute la crèche
                                </p>
                              </td>
                            )}

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-4">
                                {actionButtons.map((button, btnIndex) => (
                                  <motion.button
                                    key={btnIndex}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`p-2 rounded-lg flex items-center justify-center ${currentColors.button.secondary}`}
                                    title={button.title}
                                    onClick={async (e) => {
                                      e.stopPropagation();
                                      setIsUpdated(false);
                                      setSelectedEvent(event);
                                      if (button.icon === Edit3) {
                                        setShowUpdateModal(true);
                                      } else if (button.icon === Eye) {
                                        setShowViewModal(true);
                                      }
                                    }}
                                  >
                                    <button.icon className="size-4 lg:size-5" />
                                  </motion.button>
                                ))}
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div
              className={`px-6 py-4 border-t ${currentColors.border} flex items-center justify-between`}
            >
              <p className={`text-sm ${currentColors.text.secondary}`}>
                Affichage de{" "}
                <span className="font-medium">
                  {(currentPage - 1) * eventPerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * eventPerPage, totalEvents)}
                </span>{" "}
                sur <span className="font-medium">{totalEvents}</span> résultats
              </p>
              <div className="flex items-center space-x-2">
                {currentPage > 1 && (
                  <motion.button
                    onClick={() => {
                      setCurrentPage((prev) => Math.max(prev - 1, 1));
                      setMaxReached(false);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg ${currentColors.button.secondary} text-sm`}
                  >
                    Précédent
                  </motion.button>
                )}
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-lg ${currentColors.button.primary} text-sm`}
                >
                  {currentPage}
                </motion.span>
                {!maxReached && (
                  <motion.button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg ${currentColors.button.secondary} text-sm`}
                  >
                    Suivant
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default EventsSection;
