import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Baby,
  Calendar,
  CalendarArrowUp,
  CalendarCog,
  Download,
  Edit3,
  Eye,
  GraduationCap,
  Plus,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  BiSolidCircleHalf,
  BiSolidCircleQuarter,
  BiSolidCircleThreeQuarter,
} from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { FaCircle, FaRegCircle } from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import { useSchedulePDF } from "./components/SchedulePDF";
import ScheduleModal from "./components/ViewSchedule";
import UpdateScheduleModal from "./components/UpdateScheduleModal";
import CreateScheduleModal from "./components/CreateSchedulePeriodModal";

const ScheduleManagementPage = () => {
  const { theme } = useTheme();
  const { generatePDF } = useSchedulePDF();
  const [schedulePerPage, setSchedulePerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [globalClasses, setGlobalClasses] = useState(0);
  const [totalSchedules, setTotalSchedules] = useState(0);
  const [totalActivities, setTotalActivities] = useState(0);
  const [schedules, setSchedules] = useState(null);
  const [filteredSchedules, setFilteredSchedules] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortSense, setSortSense] = useState("-");
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedScheduleDetails, setSelectedScheduleDetails] = useState(null);
  const { user } = useUser();
  // initial fetch
  useEffect(() => {
    if (!user) return;
    if (!isUpdated && schedules) return;
    const fetchSchedules = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/schedules/period?admin_id=${user.id}&perPage=${schedulePerPage}&page=${currentPage}&type=active`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Error fetching schedules:", data.message);
        } else {
          if (data.schedules.length == 0) {
            setMaxReached(true);
          } else {
            setSchedules(data.schedules);
            setFilteredSchedules(data.schedules);
            setTotalSchedules(data.meta.totalActiveSchedules);
            setGlobalClasses(data.meta.totalClassrooms);
            setTotalActivities(data.meta.totalSlots);
            if (currentPage >= data.pagination.pages) {
              setMaxReached(true);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    };
    fetchSchedules();
  }, [user, currentPage, isUpdated]);

  // filter
  useEffect(() => {
    if (!schedules) return;

    const filteredSchedules = schedules.filter((schedule) => {
      const matchesCategory =
        categoryFilter === "all" ||
        schedule.classroom.category === categoryFilter;

      return matchesCategory;
    });
    setFilteredSchedules(filteredSchedules);
  }, [schedules, categoryFilter]);

  // sort
  useEffect(() => {
    if (!filteredSchedules) return;
    const sortedSchedules = [...filteredSchedules].sort((a, b) => {
      const aCount = a._count.schedules;
      const bCount = b._count.schedules;
      if (sortSense === "+") {
        return aCount - bCount;
      } else {
        return bCount - aCount;
      }
    });
    setFilteredSchedules(sortedSchedules);
  }, [sortSense]);

  // fetch selected schedule details
  const fetchSelectedSchedule = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/schedules/classroom/${selectedSchedule.classroom.id}/week?admin_id=${user.id}`,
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
        setSelectedScheduleDetails(data.weeklySchedule);
      }
    } catch (error) {
      console.error("Error fetching schedule:", error);
    }
  };

  const colors = {
    light: {
      bg: "bg-pink-200",
      card: "bg-pink-100 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
        secondary:
          "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
        danger:
          "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white",
        warning:
          "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white",
      },
      category: {
        BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
        PETIT: "bg-amber-100 text-amber-800 border-amber-300",
        MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
        GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
      },
      capacity: {
        EMPTY: " text-gray-800 border-gray-300",
        QUARTER: " text-blue-800 border-blue-300",
        HALF: " text-yellow-800 border-yellow-300",
        THREE_QUARTER: " text-green-800 border-green-300",
        FULL: " text-red-800 border-red-300",
      },
      hover: "hover:shadow-xl hover:shadow-emerald-100/50",
      input:
        "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
      card: "bg-gray-900/50 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        secondary:
          "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
        danger:
          "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white",
        warning:
          "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white",
      },
      category: {
        BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
        PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
        MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
        GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
      },
      capacity: {
        EMPTY: " text-gray-400 border-gray-600",
        QUARTER: " text-blue-300 border-blue-700",
        HALF: " text-yellow-300 border-yellow-700",
        THREE_QUARTER: " text-green-300 border-green-700",
        FULL: " text-red-300 border-red-700",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    },
  };

  const currentColors = colors[theme];

  const getCategoryIcon = (category) => {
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

  const getRatioIcon = (assignments, capacity) => {
    const ratio = assignments / capacity;
    if (ratio == 0) return FaRegCircle;
    if (ratio <= 0.25) return BiSolidCircleQuarter;
    if (ratio < 0.5 && ratio >= 0.25) return BiSolidCircleHalf;
    if (ratio < 0.75 && ratio >= 0.5) return BiSolidCircleThreeQuarter;
    if (ratio >= 0.75 && ratio <= 1) return FaCircle;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  // PDF export function
  const handleExportPDF = async () => {
    if (!selectedScheduleDetails) {
      console.error("No schedule details available for PDF generation.");
      return;
    }
    const result = await generatePDF(selectedScheduleDetails);
    if (result.success) {
      console.log(`PDF généré: ${result.fileName}`);
    } else {
      console.error("Erreur:", result.error);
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
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  <Calendar
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Emplois du Temps
                  </h1>
                </div>
              </div>
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsUpdated(false);
                  setShowCreateModal(true);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl ${currentColors.button.primary} font-medium shadow-lg flex items-center space-x-2`}
              >
                <Plus className="size-5 md:size-8" />
                <span className="tracking-wider">Nouvel Emplois</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-8"
          >
            {filteredSchedules &&
              [
                {
                  label: "Total Emplois",
                  value: totalSchedules,
                  icon: CalendarArrowUp,
                  color: "bg-cyan-200",
                  iconColor: "cyan-700",
                },
                {
                  label: "Classe Sans Emploi",
                  value: globalClasses - totalSchedules,
                  icon: CalendarCog,
                  color: "bg-red-200",
                  iconColor: "red-700",
                },
                {
                  label: "Total Activités",
                  value: totalActivities,
                  icon: Activity,
                  color: "bg-blue-300",
                  iconColor: "blue-700",
                },
              ].map((stat, index) => (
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
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className={`p-2 rounded-xl  ${
                        theme === "dark" && `${stat.color}`
                      }`}
                    >
                      <stat.icon
                        className={`size-6 md:size-9 text-${stat.iconColor}`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>

          {/* Filters */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} px-16 flex flex-row items-center justify-between border rounded-2xl p-6 shadow-lg mb-8`}
          >
            {/* Progression */}
            <div className="text-center">
              <p
                className={`text-lg tracking-widest ${currentColors.text.secondary} mb-2`}
              >
                Progression
              </p>
              <div
                className={`w-full ${currentColors.category["MOYEN"]} rounded-full h-3`}
              >
                <div
                  className={`${
                    colors[theme === "light" ? "dark" : "light"].category[
                      "MOYEN"
                    ]
                  } h-3 rounded-full transition-all duration-300`}
                  style={{
                    width: `${
                      (totalSchedules / (globalClasses + totalSchedules)) * 100
                    }%`,
                  }}
                />
              </div>
              <p
                className={`text-base lg:text-lg tracking-wider ${currentColors.text.secondary} font-semibold mt-2`}
              >
                {totalSchedules}/{globalClasses + totalSchedules} emplois du
                temps assignés
              </p>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
              {/* Filters */}
              <div className="flex flex-wrap gap-x-4 items-center justify-center">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Tous les categories</option>
                  <option value="BEBE">BEBE</option>
                  <option value="PETIT">PETIT</option>
                  <option value="MOYEN">MOYEN</option>
                  <option value="GRAND">GRAND</option>
                </select>

                <select
                  value={sortSense}
                  onChange={(e) => setSortSense(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="-">Tri par Progression</option>
                  <option value="+">Croissant</option>
                  <option value="-">Décroissant</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Classes Table */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg overflow-hidden`}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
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
                      Classe
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Educateur
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Nombre d'Enfants
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Debut
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Fin
                    </th>
                    <th
                      className={`px-6 py-4 text-start font-semibold ${currentColors.text.primary}`}
                    >
                      Créneaux
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Progression
                    </th>
                    <th
                      className={`px-6 py-4 text-right font-semibold ${currentColors.text.primary}`}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y  ${
                    theme === "dark" ? "divide-gray-200" : "divide-pink-300"
                  }
                border-y ${
                  theme === "dark" ? "border-gray-200" : "border-pink-300"
                }`}
                >
                  <AnimatePresence>
                    {filteredSchedules &&
                      filteredSchedules.map((schedule, index) => {
                        const CategoryIcon = getCategoryIcon(
                          schedule.classroom.category
                        );
                        const CapacityIcon = getRatioIcon(
                          schedule.classroom._count.assignments,
                          schedule.classroom.capacity
                        );

                        const getRationString = (assignments, capacity) => {
                          const ratio = assignments / capacity;
                          if (ratio == 0) return "EMPTY";
                          if (ratio <= 0.25) return "QUARTER";
                          if (ratio < 0.5 && ratio >= 0.25) return "HALF";
                          if (ratio < 0.75 && ratio >= 0.5)
                            return "THREE_QUARTER";
                          if (ratio >= 0.75 && ratio <= 1) return "FULL";
                        };

                        const actionButtons = [
                          { icon: Eye, title: "Voir" },
                          { icon: Edit3, title: "Modifier" },
                          { icon: Download, title: "Exporter" },
                        ];

                        return (
                          <motion.tr
                            key={schedule.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.05,
                            }}
                            className={`${currentColors.hover} transition-all duration-200 cursor-pointer`}
                          >
                            {/* Class Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                      currentColors.category[
                                        schedule.classroom.category
                                      ]
                                    } ring-2 ring-white shadow-lg`}
                                  >
                                    {schedule.classroom.category && (
                                      <CategoryIcon className={`w-6 h-6`} />
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {schedule.classroom.name}
                                  </p>
                                  <p
                                    className={`text-sm ${currentColors.text.secondary}`}
                                  >
                                    {schedule.classroom.ageMin} -{" "}
                                    {schedule.classroom.ageMax}{" "}
                                    {schedule.classroom.category === "BEBE"
                                      ? "mois"
                                      : "ans"}
                                  </p>
                                </div>
                              </div>
                            </td>
                            {/* Teacher Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  {schedule.classroom.teacher
                                    .profile_picture ? (
                                    <img
                                      src={
                                        schedule.classroom.teacher
                                          .profile_picture
                                      }
                                      alt={`${schedule.classroom.teacher.name} ${schedule.classroom.teacher.familyName}`}
                                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        schedule.classroom.teacher.gender ===
                                        "H"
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
                                      schedule.classroom.teacher.gender === "H"
                                        ? "bg-blue-400"
                                        : "bg-pink-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {schedule.classroom.teacher.name}{" "}
                                    {schedule.classroom.teacher.familyName}
                                  </p>
                                  <p
                                    className={`text-sm ${currentColors.text.secondary}`}
                                  >
                                    {schedule.classroom.teacher.email}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Enfants assignés */}
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-start pl-8 space-x-5">
                                <div
                                  className={`p-2 rounded-full ${
                                    currentColors.capacity[
                                      getRationString(
                                        schedule.classroom._count.assignments,
                                        schedule.classroom.capacity
                                      )
                                    ]
                                  } border`}
                                >
                                  <CapacityIcon className="size-6" />
                                </div>
                                <span
                                  className={`font-semibold text-lg tracking-wide hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {schedule.classroom._count.assignments}
                                </span>
                              </div>
                            </td>

                            {/* Start Date */}
                            <td className="px-6 py-4">
                              <p
                                className={`text-lg tracking-wider ${currentColors.text.primary}`}
                              >
                                {new Date(
                                  schedule.startDate
                                ).toLocaleDateString("fr-FR", {
                                  month: "short",
                                  day: "numeric",
                                })}
                              </p>
                            </td>

                            {/* End Date */}
                            <td className="px-6 py-4">
                              <p
                                className={`tracking-wider text-lg ${currentColors.text.primary}`}
                              >
                                {schedule.endDate
                                  ? new Date(
                                      schedule.endDate
                                    ).toLocaleDateString("fr-FR", {
                                      month: "short",
                                      day: "numeric",
                                    })
                                  : "En cours"}
                              </p>
                            </td>

                            {/* Number of Activities */}
                            <td className="pl-10 py-4">
                              <div className="flex items-center space-x-3">
                                <Activity
                                  className={`size-6 ${currentColors.text.accent}`}
                                />
                                <p
                                  className={`font-semibold text-xl ${currentColors.text.accent}`}
                                >
                                  {schedule._count.schedules}
                                </p>
                              </div>
                            </td>

                            {/* Progression */}
                            <td className="px-6 py-4">
                              <div
                                className={`w-24 lg:w-32 h-5 ${
                                  theme === "dark"
                                    ? "bg-gray-700"
                                    : "bg-emerald-700"
                                } rounded-full overflow-hidden`}
                              >
                                <div
                                  className={`h-5 ${
                                    theme === "dark"
                                      ? "bg-emerald-500"
                                      : "bg-emerald-300"
                                  }  transition-all duration-500`}
                                  style={{
                                    width: `${
                                      (schedule._count.schedules / 20) * 100
                                    }%`,
                                  }}
                                />
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-4">
                                {actionButtons.map(
                                  (button, btnIndex) =>
                                    !(
                                      button.title === "Exporter" &&
                                      schedule._count.schedules === 0
                                    ) && (
                                      <motion.button
                                        key={btnIndex}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-2 rounded-lg flex items-center justify-center ${currentColors.button.secondary}`}
                                        title={button.title}
                                        onClick={async (e) => {
                                          e.stopPropagation();
                                          setIsUpdated(false);
                                          setSelectedSchedule(schedule);
                                          if (button.icon === Edit3) {
                                            setShowUpdateModal(true);
                                          } else if (button.icon === Eye) {
                                            setShowViewModal(true);
                                          } else if (button.icon === Download) {
                                            await fetchSelectedSchedule();
                                            await handleExportPDF();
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
                  {(currentPage - 1) * schedulePerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * schedulePerPage, totalSchedules)}
                </span>{" "}
                sur <span className="font-medium">{totalSchedules}</span>{" "}
                résultats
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
      {showViewModal && selectedSchedule && (
        <ScheduleModal
          currentColors={currentColors}
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          classroom={selectedSchedule.classroom}
        />
      )}
      {showUpdateModal && selectedSchedule && (
        <UpdateScheduleModal
          currentColors={currentColors}
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          classroom={selectedSchedule.classroom}
          schedule={selectedSchedule}
          setIsUpdated={setIsUpdated}
          type="update"
        />
      )}
      {showCreateModal && (
        <CreateScheduleModal
          currentColors={currentColors}
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}
    </>
  );
};

export default ScheduleManagementPage;
