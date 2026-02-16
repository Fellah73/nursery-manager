import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { containerVariants, itemVariants } from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import {
  Album,
  Cake,
  Calendar,
  Edit3,
  Expand,
  Eye,
  EyeOff,
  FireExtinguisher,
  GraduationCap,
  Images,
  Plus,
  Spade,
  Timer,
  Trash,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { BsFillCalendarEventFill } from "react-icons/bs";
import { CiCalendar, CiMapPin } from "react-icons/ci";
import CalendarViewModal from "./CalendarViewModal";
import HandleEventModal from "./HandleEventModal";
import DeleteEventModal from "./DeleteEventModal";
import EventMediaModal from "./EventMediaModal";
import {
  eventsSectionColors,
  eventsStats,
  eventTypeOptions,
} from "./EventsStaticData";
import SoonestBirthdaysModal from "./SoonestBirthdaysModal";
import ViewEventModal from "./ViewEventModal";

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
  const [selectedEventDetails, setSelectedEventDetails] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateEventGallery, setShowUpdateEventGallery] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSoonestBirthdays, setShowSoonestBirthdays] = useState(false);
  const [showCalendarView, setShowCalendarView] = useState(false);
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
              console.log("Max page reached");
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

  // filter by type , visibility
  useEffect(() => {
    if (!events) return;

    const filteredEvents = events.filter((event) => {
      const matchestype =
        typeEventFilter === "all" || event.eventType === typeEventFilter;

      const matchesVisibility =
        visiblityFilter === "all" ||
        event.isPublished.toString() === visiblityFilter;

      return matchestype && matchesVisibility;
    });
    setFilteredEvents(filteredEvents);
  }, [events, typeEventFilter, visiblityFilter]);

  // filter by birthday category (if type is birthday)
  useEffect(() => {
    if (typeEventFilter !== "BIRTHDAY") return;
    if (!events) return;
    const filteredEvents = events.filter((event) => {
      const matchesBirthCategory =
        birthCategoryFilter === "all" || event.category === birthCategoryFilter;
      const matchesEventType = event.eventType === "BIRTHDAY";

      return matchesBirthCategory && matchesEventType;
    });

    setFilteredEvents(filteredEvents);
  }, [events, typeEventFilter, birthCategoryFilter]);

  // filter by date
  useEffect(() => {
    if (!events) return;

    // Obtenir les dates de référence
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-11

    // Début et fin du mois actuel
    const startOfMonth = new Date(currentYear, currentMonth, 1);
    const endOfMonth = new Date(currentYear, currentMonth + 1, 0, 23, 59, 59);

    // Début et fin du mois prochain
    const startOfNextMonth = new Date(currentYear, currentMonth + 1, 1);
    const endOfNextMonth = new Date(
      currentYear,
      currentMonth + 2,
      0,
      23,
      59,
      59
    );

    const dateFilteredEvents = filteredEvents.filter((event) => {
      const eventDate = new Date(event.eventDate);

      // Appliquer le filtre par date
      switch (dateFilter) {
        case "PASSE":
          // Événements avant aujourd'hui
          return eventDate < now;

        case "NOW":
          // Événements de ce mois
          return eventDate >= startOfMonth && eventDate <= endOfMonth;

        case "SOON":
          // Événements du mois prochain
          return eventDate >= startOfNextMonth && eventDate <= endOfNextMonth;

        case "LATER":
          // Événements après le mois prochain
          return eventDate > endOfNextMonth;

        default:
          return true;
      }
    });

    setFilteredEvents(dateFilteredEvents);
  }, [events, dateFilter]);

  const currentColors = eventsSectionColors[theme];

  const fetchEventDetails = async (event) => {
    try {
      const response = await fetch(
        `http://localhost:3001/events/${event.id}?admin_id=${user.id}`,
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
        setSelectedEventDetails(data.event);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const deleteEvent = async (event) => {
    try {
      const response = await fetch(
        `http://localhost:3001/events/${event.id}?admin_id=${user.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!data.success) {
        console.error("Error fetching events:", data.message);
      } else {
        setIsUpdated(true);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handlePublishEvent = async (event) => {
    try {
      const response = await fetch(
        `http://localhost:3001/events/publish/${event.id}?admin_id=${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!data.success) {
        console.error("Error fetching events:", data.message);
      } else {
        setIsUpdated(true);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`h-[2000px] ${currentColors.bg} p-6 transition-all duration-500`}
      >
        <div className="max-w-5xl md:max-w-7xl mx-auto">
          {/* Header & Feautures */}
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

              <div className="flex items-center space-x-4">
                {/* Add Event Button */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsUpdated(false);
                    setShowCreateModal(true);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-xl ${
                    theme === "dark" ? "bg-pink-900" : "bg-pink-400"
                  } text-white font-medium shadow-lg flex items-center space-x-3`}
                >
                  <Plus className={`size-5 md:size-8`} />
                  <span className="tracking-wider text-lg">Ajouter Event</span>
                </motion.button>

                {/* Calendar Event Button */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCalendarView(true);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-xl ${
                    theme === "dark" ? "bg-emerald-600" : "bg-emerald-700"
                  } text-white font-medium shadow-lg flex items-center space-x-3`}
                >
                  <Calendar className={`size-5 md:size-8`} />
                  <span className="tracking-wider text-lg">Vue Calendrier</span>
                </motion.button>

                {/* Soonest Birthdays Button */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSoonestBirthdays(true);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-xl ${
                    theme === "dark" ? "bg-fuchsia-700" : "bg-fuchsia-900"
                  } text-white font-medium shadow-lg flex items-center space-x-3`}
                >
                  <Cake className={`size-5 md:size-8`} />
                  <span className="tracking-wider text-lg">Anniversaires</span>
                </motion.button>
              </div>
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
            className={`${currentColors.card} ${currentColors.border} flex flex-row items-center justify-between border rounded-2xl p-6 shadow-lg mb-8`}
          >
            {/* Soonest Event */}
            {events && events.length > 0 && (
              <div className="flex flex-row justify-center items-center space-x-8">
                {/* Header */}
                <div className="text-center">
                  <h2
                    className={`text-xl font-bold tracking-wider mb-2 ${currentColors.text.primary}`}
                  >
                    Prochain Event
                  </h2>

                  {/* Days Left */}
                  {events &&
                    events.length > 0 &&
                    events[0].eventDate &&
                    (() => {
                      const daysLeft = Math.max(
                        0,
                        Math.ceil(
                          (new Date(events[0].eventDate) - new Date()) /
                            (1000 * 60 * 60 * 24)
                        )
                      );
                      return (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                          className={`
                        px-4 py-2 font-bold flex flex-col gap-y-5 items-center
                       `}
                        >
                          <span
                            className={`font-extrabold text-lg tracking-wide ${currentColors.text.primary}`}
                          >
                            {daysLeft === 0
                              ? "C'est aujourd'hui !"
                              : daysLeft === 1
                              ? "C'est demain !"
                              : daysLeft < 0
                              ? "Événement passé"
                              : daysLeft <= 7
                              ? `Dans ${daysLeft} jours !`
                              : `Dans ${daysLeft} jours`}
                          </span>

                          <motion.div
                            className={`mt-2 ${currentColors.text.primary} size-12`}
                            animate={{ rotate: [0, -10, 10, -10, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              repeatDelay: 2,
                            }}
                          >
                            {daysLeft === 0 ? (
                              <Cake className="size-12" />
                            ) : daysLeft === 1 ? (
                              <FireExtinguisher className="size-12" />
                            ) : daysLeft <= 3 ? (
                              <Spade className="size-12" />
                            ) : daysLeft <= 7 ? (
                              <Timer className="size-12" />
                            ) : (
                              <Calendar className="size-12" />
                            )}
                          </motion.div>
                        </motion.div>
                      );
                    })()}
                </div>
                {/* Event Details */}
                <div className="text-center p-2">
                  {/* Type Event */}
                  <div
                    className={`flex justify-start items-center space-x-2 ${
                      currentColors.eventType[events[0].eventType].split(" ")[1]
                    } mb-2`}
                  >
                    {React.createElement(
                      eventTypeOptions.find(
                        (option) => option.value === events[0].eventType
                      )?.icon,
                      {
                        className: `size-10 mr-8 ${
                          currentColors.eventType[events[0].eventType].split(
                            " "
                          )[1]
                        }`,
                      }
                    )}

                    <span className={`text-lg font-bold tracking-widest`}>
                      {events &&
                        events.length > 0 &&
                        `${
                          eventTypeOptions.find(
                            (option) => option.value === events[0].eventType
                          )?.label
                        } `}
                    </span>
                  </div>

                  {/* Event Title */}
                  <div
                    className={`flex justify-start items-center space-x-2 ${currentColors.text.primary} mb-2`}
                  >
                    {React.createElement(CiMapPin, {
                      className: `size-10 mr-8 ${currentColors.text.primary}`,
                    })}

                    <span className={`text-lg font-bold tracking-widest`}>
                      {events && events.length > 0 && `${events[0].title}`}
                    </span>
                  </div>

                  {/* Event Date */}
                  <div
                    className={`flex justify-start items-center space-x-2 ${currentColors.text.primary} mb-2`}
                  >
                    {React.createElement(CiCalendar, {
                      className: `size-10 mr-8 ${currentColors.text.primary}`,
                    })}

                    <span className={`text-lg font-bold tracking-widest`}>
                      {events &&
                        events.length > 0 &&
                        `${new Date(events[0].eventDate).toLocaleDateString(
                          "fr-FR",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}`}
                    </span>
                  </div>
                </div>{" "}
              </div>
            )}

            {/* All Filters */}
            <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
              <div
                className={` ${
                  stats.anniversaires > 0
                    ? "grid grid-cols-2 gap-8"
                    : "flex flex-wrap gap-x-4"
                } items-center justify-center`}
              >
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
                {typeEventFilter === "BIRTHDAY" && stats.anniversaires > 0 && (
                  <select
                    value={birthCategoryFilter}
                    onChange={(e) => setBirthCategoryFilter(e.target.value)}
                    className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                  >
                    <option value="all">Catégorie d'anniversaire</option>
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

          {/* Events Table */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg overflow-hidden`}
          >
            <div className="overflow-x-auto">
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
                    {/* Event Type */}
                    <th
                      className={`px-6 py-4 text-center font-semibold ${currentColors.text.primary}`}
                    >
                      Type
                    </th>

                    {/* Event Title */}
                    <th
                      className={`px-6 py-4 text-center font-semibold ${currentColors.text.primary}`}
                    >
                      Titre
                    </th>

                    {/* Event Date */}
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Date
                    </th>

                    {/* Event Visibility */}
                    <th
                      className={`px-6 py-4 text-center font-semibold ${currentColors.text.primary}`}
                    >
                      Visibilité
                    </th>

                    {/* Event Child (if birthday) */}
                    {stats.anniversaires > 0 && (
                      <th
                        className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                      >
                        Enfant
                      </th>
                    )}

                    {/* Actions */}
                    <th
                      className={`px-6 py-4 text-center font-semibold ${currentColors.text.primary}`}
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
                          { icon: EyeOff, title: "Masquer" },
                          { icon: Eye, title: "Publier" },
                          { icon: Expand, title: "Voir" },
                          { icon: Edit3, title: "Modifier Event" },
                          { icon: Images, title: "Gérer Médias" },
                          { icon: Trash, title: "Supprimer" },
                        ];

                        const eventTypeInfos = eventTypeOptions.find(
                          (type) => type.value === event.eventType
                        );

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
                            {/* Event type */}
                            <td className="px-4 py-4">
                              <div
                                className={`flex items-center justify-between space-x-1 px-4 ${
                                  currentColors.eventType[event.eventType]
                                } p-2 rounded-lg border`}
                              >
                                {React.createElement(eventTypeInfos.icon, {
                                  className: `size-8`,
                                })}
                                <span
                                  className={`font-semibold text-lg tracking-widest`}
                                >
                                  {eventTypeInfos.label}
                                </span>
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
                                className={`text-base font-semibold tracking-wide ${currentColors.text.primary}`}
                              >
                                {new Date(event.eventDate).toLocaleDateString(
                                  "fr-FR",
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )}
                              </p>
                            </td>

                            {/* Event Visibilité */}
                            <td className="px-6 py-4">
                              <div
                                className={`flex items-center justify-between px-4 py-3 rounded-2xl border ${
                                  eventsSectionColors[theme].visiblity[
                                    event.isPublished
                                      ? "PUBLISHED"
                                      : "UNPUBLISHED"
                                  ]
                                }`}
                              >
                                {event.isPublished ? (
                                  <Album className="size-7" />
                                ) : (
                                  <EyeOff className="size-7" />
                                )}

                                <span
                                  className={`font-semibold text-lg tracking-widest`}
                                >
                                  {event.isPublished ? "Publié" : "Masqué"}
                                </span>
                              </div>
                            </td>

                            {/* Event Child */}
                            {event.eventType === "BIRTHDAY" ? (
                              <td className="px-2 py-4">
                                <div className="flex items-center space-x-4">
                                  <div className="relative hidden lg:block">
                                    {event.child.profile_picture ? (
                                      <img
                                        src={event.child.profile_picture}
                                        alt={`${event.child.full_name}`}
                                        className="size-11 rounded-full object-cover ring-2 ring-white shadow-lg"
                                      />
                                    ) : (
                                      <div
                                        className={`size-9 rounded-full flex items-center justify-center ${
                                          event.child.gender === "H"
                                            ? "bg-blue-400"
                                            : "bg-pink-400"
                                        } ring-2 ring-white shadow-lg`}
                                      >
                                        <GraduationCap
                                          className={`size-7 text-white`}
                                        />
                                      </div>
                                    )}
                                    <div
                                      className={`absolute -bottom-1 -right-1 size-3 rounded-full border-2 border-white ${
                                        event.child.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-500"
                                      }`}
                                    />
                                  </div>
                                  <div>
                                    <p
                                      className={`font-semibold text-base ${currentColors.text.primary}`}
                                    >
                                      {event.child.full_name}
                                    </p>
                                    <p
                                      className={`font-thin text-sm ${currentColors.text.secondary}`}
                                    >
                                      {event.category}
                                    </p>
                                  </div>
                                </div>
                              </td>
                            ) : (
                              stats.anniversaires > 0 && <td></td>
                            )}

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-2">
                                {actionButtons.map(
                                  (button, btnIndex) =>
                                    ((button.title === "Masquer" &&
                                      event.isPublished) ||
                                      (button.title === "Publier" &&
                                        !event.isPublished) ||
                                      (button.title !== "Masquer" &&
                                        button.title !== "Publier")) && (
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
                                          await fetchEventDetails(event);
                                          if (button.icon === Edit3) {
                                            setShowUpdateModal(true);
                                          } else if (button.icon === Expand) {
                                            setShowViewModal(true);
                                          } else if (
                                            button.icon === Eye ||
                                            button.icon === EyeOff
                                          ) {
                                            await handlePublishEvent(event);
                                          } else if (button.icon === Images) {
                                            setShowUpdateEventGallery(true);
                                          } else if (button.icon === Trash) {
                                            setShowDeleteModal(true);
                                          }
                                        }}
                                      >
                                        <button.icon className="size-4 lg:size-5" />
                                      </motion.button>
                                    )
                                )}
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

      {/* Calendar View Modal */}
      {showCalendarView && (
        <CalendarViewModal
          isOpen={showCalendarView}
          onClose={() => setShowCalendarView(false)}
        />
      )}

      {/* Soonest Birthdays Modal */}
      {showSoonestBirthdays && (
        <SoonestBirthdaysModal
          isOpen={showSoonestBirthdays}
          onClose={() => setShowSoonestBirthdays(false)}
          currentColors={currentColors}
        />
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <HandleEventModal
          type={"create"}
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}

      {/* Event View Modal */}
      {showViewModal && selectedEvent && selectedEventDetails && (
        <ViewEventModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          event={selectedEventDetails}
        />
      )}

      {/* Update Event Modal */}
      {showUpdateModal && (
        <HandleEventModal
          type={"update"}
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          event={selectedEventDetails}
          setIsUpdated={setIsUpdated}
        />
      )}

      {/* Update Event Media Modal */}
      {showUpdateEventGallery && selectedEvent && selectedEventDetails && (
        <EventMediaModal
          isOpen={showUpdateEventGallery}
          onClose={() => setShowUpdateEventGallery(false)}
          event={selectedEventDetails}
          eventID={selectedEvent.id}
          eventImages={selectedEventDetails.images}
          type="update"
        />
      )}

      {/* Delete Event Modal */}
      {showDeleteModal && selectedEvent && (
        <DeleteEventModal
          isOpen={showDeleteModal}
          currentColors={currentColors}
          onClose={() => setShowDeleteModal(false)}
          event={selectedEvent}
          onDelete={async () => {
            await deleteEvent(selectedEvent);
            setShowDeleteModal(false);
          }}
        />
      )}
    </>
  );
};

export default EventsSection;
