import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import {
  classroomsSectionColors,
  containerVariants,
  itemVariants,
} from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Ban,
  Clock5,
  ClockAlert,
  ClockFading,
  Download,
  GraduationCap,
  Pointer,
  Timer,
  User,
  Users,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { MdDone } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import { TbClockCheck } from "react-icons/tb";
import CheckStaffTimeModal from "./StaffAttendanceCheckTimeModal";
import { useStaffAttendanceListPDF } from "./StaffAttendancesListPDF";

const StaffAttendancesSection = () => {
  const { theme } = useTheme();
  const { generatePDF } = useStaffAttendanceListPDF();
  const [attendances, setAttendances] = useState([]);
  const [filteredAttendances, setFilteredAttendances] = useState(null);
  const [classroomCategoryFilter, setClassroomCategoryFilter] = useState("all");
  const [attendStatusFilter, setAttendStatusFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [isUpdated, setIsUpdated] = useState(true);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [showCheckTimesModal, setShowCheckTimesModal] = useState(false);
  const [checkTime, setCheckTime] = useState("check In");
  const { user } = useUser();

  // initial fetch
  useEffect(() => {
    if (!user) return;
    if (!isUpdated) return;
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/attendance/staff?admin_id=${user.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Error fetching users:", data.message);
        } else {
          setAttendances(data.attendances);
          setFilteredAttendances(data.attendances);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [user, isUpdated]);

  // filter
  useEffect(() => {
    if (!attendances) return;

    const filteredAttendances = attendances.filter((attendance) => {
      const matchesStatus =
        attendStatusFilter === "all" ||
        attendance.status === attendStatusFilter;

      const matcherGender =
        genderFilter === "all" || attendance.user.gender === genderFilter;

      const matchesCategory =
        classroomCategoryFilter === "all" ||
        attendance.user.classroom.category === classroomCategoryFilter;

      return matchesStatus && matcherGender && matchesCategory;
    });
    setFilteredAttendances(filteredAttendances);
  }, [attendances, attendStatusFilter, genderFilter, classroomCategoryFilter]);

  const handleExportPDF = async () => {
    if (!attendances) {
      console.error("No attendance details available for PDF generation.");
      return;
    }
    const result = await generatePDF(filteredAttendances);
    if (result.success) {
      console.log(`PDF généré: ${result.fileName}`);
    } else {
      console.error("Erreur:", result.error);
    }
  };

  const currentColors = classroomsSectionColors[theme];

  const statusLabels = {
    PRESENT: "Présent",
    ABSENT: "Absent",
    PENDING: "Pas Encore",
    LATE: "En Retard",
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PRESENT":
        return MdDone;
      case "ABSENT":
        return Ban;
      case "PENDING":
        return Timer;
      case "LATE":
        return ClockAlert;
      default:
        return Users;
    }
  };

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

  const getNiceTime = (dateString) => {
    if (!dateString) return "--:--";
    return dateString.split("T")[1].split(".")[0].slice(0, 5);
  };

  const getNiceDate = (dateString) => {
    if (!dateString) return "--/--/----";
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", options);
  };

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`h-[3000px] ${currentColors.bg} p-6 transition-all duration-500`}
      >
        <div className="max-w-5xl md:max-w-7xl mx-auto">
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  <User
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-lg md:text-2xl font-bold tracking-wider ${currentColors.text.secondary}`}
                  >
                    Présence des Educateurs
                  </h1>
                  <h1
                    className={`text-xl font-semibold tracking-wider ${currentColors.text.secondary}`}
                  >
                    {getNiceDate(Date.now())}
                  </h1>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 mb-8"
          >
            {attendances &&
              [
                {
                  label: "Totals Educateurs",
                  value: attendances ? attendances.length : 0,
                  icon: GraduationCap,
                  darkColor: "blue-200",
                  lightColor: "blue-700",
                },
                {
                  label: "Totals Présents",
                  value: attendances
                    ? attendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "PRESENT" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: TbClockCheck,
                  darkColor: "green-300",
                  lightColor: "green-700",
                },
                {
                  label: "Totals Retards",
                  value: attendances
                    ? attendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "LATE" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: Clock5,
                  darkColor: "yellow-300",
                  lightColor: "yelllow-700",
                },
                {
                  label: "Pas Encore Arrivés",
                  value: attendances
                    ? attendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "PENDING" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: ClockFading,
                  darkColor: "orange-300",
                  lightColor: "orange-700",
                },
                {
                  label: "Totals Absents",
                  value: attendances
                    ? attendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "ABSENT" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: Ban,
                  darkColor: "red-200",
                  lightColor: "red-700",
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
                        className={`${currentColors.text.secondary} text-lg tracking-wider font-medium`}
                      >
                        {stat.label}
                      </p>
                      <p
                        className={`${currentColors.text.primary} text-2xl font-bold mt-1`}
                      >
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-2 rounded-xl`}>
                      <stat.icon
                        className={`size-6 md:size-12 ${
                          theme === "dark"
                            ? `text-${stat.darkColor}`
                            : `text-${stat.lightColor}`
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>

          {/* Filters & Actions */}
          {attendances && (
            <motion.div
              variants={itemVariants}
              className={`${currentColors.card} ${currentColors.border} px-16 flex flex-row items-center justify-between border rounded-2xl p-6 shadow-lg mb-8`}
            >
              {/* Progression */}
              <div className="text-center">
                <p
                  className={`text-lg tracking-widest ${currentColors.text.secondary} mb-2`}
                >
                  Educateur Présents
                </p>
                <div
                  className={`w-full ${currentColors.category["MOYEN"]} rounded-full h-3`}
                >
                  <div
                    className={`h-3 rounded-full transition-all duration-300 
                      ${
                        classroomsSectionColors[
                          theme === "light" ? "dark" : "light"
                        ].category["MOYEN"]
                      }`}
                    style={{
                      width: `${
                        (attendances.filter((a) => a.status === "PRESENT")
                          .length /
                          (attendances.length || 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>
                <p
                  className={`text-base lg:text-lg tracking-wider ${currentColors.text.secondary} font-semibold mt-2`}
                >
                  {attendances.filter((a) => a.status === "PRESENT").length}/
                  {attendances.length}
                </p>
              </div>
              {/* Filters & Actions */}
              <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
                <div className="flex flex-wrap gap-x-4 items-center justify-center">
                  {/* Category Filter */}
                  <select
                    value={classroomCategoryFilter}
                    onChange={(e) => setClassroomCategoryFilter(e.target.value)}
                    className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                  >
                    <option value="all">Category de classe</option>
                    <option value="BEBE">Bébé</option>
                    <option value="PETIT">Petit</option>
                    <option value="MOYEN">Moyen</option>
                    <option value="GRAND">Grand</option>
                  </select>

                  {/* Gender Filter */}
                  <select
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value)}
                    className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                  >
                    <option value="all">Genre</option>
                    <option value="H">Garçon</option>
                    <option value="M">Fille</option>
                  </select>

                  {/* Status Filter */}
                  <select
                    value={attendStatusFilter}
                    onChange={(e) => setAttendStatusFilter(e.target.value)}
                    className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                  >
                    <option value="all">Status</option>
                    <option value="PENDING">Pas Encore</option>
                    <option value="PRESENT">Présent</option>
                    <option value="LATE">En Retard</option>
                    <option value="ABSENT">Absent</option>
                  </select>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-x-4 items-center justify-center text-lg tracking-wider">
                    <button
                      onClick={handleExportPDF}
                      className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                    >
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Attendances Table */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg overflow-hidden`}
          >
            {/* Table */}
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
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Educateur
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Classroom
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Status
                    </th>
                    <th
                      className={`px-6 py-4 text-center font-semibold ${currentColors.text.primary}`}
                    >
                      Check In
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Check Out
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
                    {filteredAttendances &&
                      filteredAttendances.map((attendance, index) => {
                        const actionButtons = [
                          { icon: Pointer, title: "Check In" },
                          {
                            icon: ClockAlert,
                            title: "Check Out",
                          },
                          {
                            icon: Timer,
                            title: "Mark as Absent",
                          },
                        ];

                        const categoryIcon = getCategoryIcon(
                          attendance.user.classroom.category
                        );

                        const checkInTime = getNiceTime(attendance.checkInTime);
                        const checkOutTime = getNiceTime(
                          attendance.checkOutTime
                        );

                        return (
                          <motion.tr
                            key={attendance.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.05,
                            }}
                            className={`${currentColors.hover} transition-all duration-200 cursor-pointer`}
                          >
                            {/* Teacher Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  {attendance.user.profile_picture ? (
                                    <img
                                      src={attendance.user.profile_picture}
                                      alt={`${attendance.user.familyName} ${attendance.user.name}`}
                                      className="size-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`size-12 rounded-full flex items-center justify-center ${
                                        attendance.user.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-300"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      {attendance.user.gender === "H" ? (
                                        <CgBoy
                                          className={`size-8 text-white`}
                                        />
                                      ) : (
                                        <CgGirl
                                          className={`size-8 text-white`}
                                        />
                                      )}
                                    </div>
                                  )}
                                  <div
                                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                      attendance.user.gender === "H"
                                        ? "bg-blue-500"
                                        : "bg-pink-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {attendance.user.familyName}{" "}
                                    {attendance.user.name}
                                  </p>
                                  <p
                                    className={`font-semibold opacity-70 ${currentColors.text.secondary} text-sm`}
                                  >
                                    {attendance.user.email}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Classroom */}
                            <td className="px-4 py-4">
                              <div
                                className={`flex items-center justify-between space-x-2 px-4 ${
                                  currentColors.category[
                                    attendance.user.classroom.category
                                  ]
                                } p-2 rounded-lg border w-[225px]`}
                              >
                                {React.createElement(categoryIcon, {
                                  className: `size-12`,
                                })}
                                <span
                                  className={`font-semibold text-base tracking-widest`}
                                >
                                  {attendance.user.classroom.name}
                                </span>
                              </div>
                            </td>

                            {/* Teacher Status */}
                            <td className="px-6 py-4">
                              <div
                                className={`flex items-center justify-center space-x-2 p-2 rounded-lg border w-48 
                                ${currentColors.status[attendance.status]}`}
                              >
                                {attendance &&
                                  (() => {
                                    const StatusIcon = getStatusIcon(
                                      attendance.status
                                    );
                                    return <StatusIcon className={`size-8`} />;
                                  })()}
                                <span
                                  className={`px-3 py-1 text-lg tracking-wider 
                                  `}
                                >
                                  {statusLabels[attendance.status]}
                                </span>
                              </div>
                            </td>

                            {/* Check In Time */}
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-start pl-8 space-x-5">
                                <span
                                  className={`font-semibold text-lg tracking-wide hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {checkInTime}
                                </span>
                              </div>
                            </td>

                            {/* Check Out Time */}
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-start pl-8 space-x-5">
                                <span
                                  className={`font-semibold text-lg tracking-wide hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {checkOutTime}
                                </span>
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-4">
                                {actionButtons.map(
                                  (button, btnIndex) =>
                                    ((attendance.status === "PENDING" &&
                                      button.title === "Check In") ||
                                      ((attendance.status === "PRESENT" ||
                                        attendance.status === "LATE") &&
                                        !attendance.checkOutTime &&
                                        button.title === "Check Out") ||
                                      (attendance.status == "PENDING" &&
                                        button.title === "Mark as Absent")) && (
                                      <motion.button
                                        key={btnIndex}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-2 rounded-lg flex items-center justify-center ${
                                          button.title === "Check Out"
                                            ? currentColors.button.warning
                                            : button.title === "Mark as Absent"
                                            ? currentColors.button.danger
                                            : currentColors.button.primary
                                        }`}
                                        title={button.title}
                                        onClick={async (e) => {
                                          e.stopPropagation();
                                          setIsUpdated(false);
                                          setSelectedAttendance(attendance);
                                          setShowCheckTimesModal(true);
                                          if (button.title === "Check In") {
                                            setCheckTime("check In");
                                          } else if (
                                            button.title === "Check Out"
                                          ) {
                                            setCheckTime("check Out");
                                          } else {
                                            setCheckTime("Absent");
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
          </motion.div>
        </div>
      </motion.div>
      {showCheckTimesModal && (
        <CheckStaffTimeModal
          isOpen={showCheckTimesModal}
          attendance={selectedAttendance}
          setIsUpdated={setIsUpdated}
          onClose={() => {
            setShowCheckTimesModal(false);
            setSelectedAttendance(null);
            setCheckTime(null);
          }}
          type={checkTime}
        />
      )}
    </>
  );
};

export default StaffAttendancesSection;
