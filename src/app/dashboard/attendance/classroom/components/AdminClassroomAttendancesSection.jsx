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
  ClockAlert,
  Download,
  Pointer,
  Timer,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import { FaChild } from "react-icons/fa6";
import { GiGraduateCap } from "react-icons/gi";
import { MdDone } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import CheckTimeModal from "./AttendanceChekTimesModal";
import { useChildrenAttendanceListPDF } from "./AttendanceListPFD";
import ClassRoomSelector from "./ClassroomSelector";
import CustomCategorySelector from "./CustomCategorySelector";

const AdminClassroomAttendancesSection = () => {
  const { theme } = useTheme();
  const { generatePDF } = useChildrenAttendanceListPDF();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClassRoomAttendances, setSelectedClassRoomAttendances] =
    useState(null);
  const [classroomsByCategory, setClassroomsByCategory] = useState([]);
  const [selectedClassRoom, setSelectedClassRoom] = useState(null);
  const [filteredAttendances, setFilteredAttendances] = useState(null);
  const [attendStatusFilter, setAttendStatusFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [globalClassRooms, setGlobalClassRooms] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [showCheckTimesModal, setShowCheckTimesModal] = useState(false);
  const [checkTime, setCheckTime] = useState("check In");
  const { user } = useUser();

  // initial fetch
  useEffect(() => {
    if (!user) return;
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/attendance/global-children?admin_id=${user.id}&classroom_id=-1`,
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
          setSelectedClassRoomAttendances(data.attendances);
          setFilteredAttendances(data.attendances);
          setGlobalClassRooms(data.metadata.classRooms);
          setSelectedCategory(Object.keys(data.metadata.classRooms)[0] || null);
          setSelectedClassRoom(
            data.metadata.classRooms[
              Object.keys(data.metadata.classRooms)[0]
            ]?.[0] || null
          );
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [user]);

  // filter classrooms by category
  useEffect(() => {
    if (!selectedCategory) return;

    const filteredClassrooms = globalClassRooms[selectedCategory] || [];

    filteredClassrooms.sort((a, b) => b.capacity - a.capacity);

    setClassroomsByCategory(filteredClassrooms);
  }, [selectedCategory, globalClassRooms]);

  // getClassRoom attendances
  useEffect(() => {
    if (!selectedCategory || !selectedClassRoom) return;

    if (!isUpdated) return;

    const fetchClassRoomAttendances = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/attendance/global-children?admin_id=${
            user.id
          }&classroom_id=${selectedClassRoom.id || -1}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Error fetching classroom attendances:", data.message);
        } else {
          setSelectedClassRoomAttendances(data.attendances);
          setIsUpdated(false);
        }
      } catch (error) {
        console.error("Error fetching classroom attendances:", error);
      }
    };

    fetchClassRoomAttendances();
  }, [selectedClassRoom, isUpdated]);

  // debug
  useEffect(() => {
    console.log(isUpdated);
  }, [isUpdated]);

  // filter
  useEffect(() => {
    if (!selectedClassRoomAttendances) return;

    const filteredAttendances = selectedClassRoomAttendances.filter(
      (attendance) => {
        const matchesStatus =
          attendStatusFilter === "all" ||
          attendance.status === attendStatusFilter;

        const matcherGender =
          genderFilter === "all" || attendance.child.gender === genderFilter;

        return matchesStatus && matcherGender;
      }
    );
    setFilteredAttendances(filteredAttendances);
  }, [selectedClassRoomAttendances, attendStatusFilter, genderFilter]);

  const resetFilters = () => {
    setAttendStatusFilter("all");
    setGenderFilter("all");
  };

  const handleExportPDF = async () => {
    if (!selectedClassRoom) {
      console.error("No classroom details available for PDF generation.");
      return;
    }
    const result = await generatePDF(selectedClassRoom, filteredAttendances);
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
              {/* Current Classroom */}
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  {selectedCategory &&
                    (() => {
                      const IconComponent = getCategoryIcon(
                        selectedCategory || "MOYEN"
                      );
                      return (
                        <IconComponent
                          className={`size-8 md:size-12 ${
                            currentColors.category[selectedCategory].split(
                              " "
                            )[1]
                          }`}
                        />
                      );
                    })()}
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    {selectedClassRoom?.name} Présences
                  </h1>
                  <h1
                    className={`text-xl font-semibold tracking-wider ${currentColors.text.secondary}`}
                  >
                    {getNiceDate(Date.now())}
                  </h1>
                </div>
              </div>
              {/* Filters (Category, Classroom) */}
              <div className="flex items-center justify-center flex-row space-x-16">
                {/* classroom selector */}
                <ClassRoomSelector
                  value={selectedClassRoom}
                  onChange={(newClassRoom) => {
                    setSelectedClassRoom(newClassRoom);
                    setIsUpdated(true);
                    resetFilters();
                  }}
                  theme={theme}
                  availableClassRooms={classroomsByCategory}
                  currentColors={currentColors}
                />
                {/* category selector */}
                <CustomCategorySelector
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  theme={theme}
                  currentColors={currentColors}
                />
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-8"
          >
            {selectedClassRoomAttendances &&
              [
                {
                  label: "Total Enfants",
                  value: selectedClassRoom
                    ? selectedClassRoom._count.assignments
                    : 0,
                  icon: FaChild,
                  darkColor: "blue-200",
                  lightColor: "blue-700",
                },
                {
                  label: "Total Présents",
                  value: selectedClassRoomAttendances
                    ? selectedClassRoomAttendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "PRESENT" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: MdDone,
                  darkColor: "green-300",
                  lightColor: "green-700",
                },
                {
                  label: "Totals Absents",
                  value: selectedClassRoomAttendances
                    ? selectedClassRoomAttendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "ABSENT" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: Ban,
                  darkColor: "red-200",
                  lightColor: "red-700",
                },
                {
                  label: "Pas Encore Arrivés",
                  value: selectedClassRoomAttendances
                    ? selectedClassRoomAttendances.reduce(
                        (acc, attendence) =>
                          acc + (attendence.status === "PENDING" ? 1 : 0),
                        0
                      )
                    : 0,
                  icon: Timer,
                  darkColor: "orange-300",
                  lightColor: "orange-700",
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

          {/* Progression & Filters & Actions */}
          {selectedClassRoom && (
            <motion.div
              variants={itemVariants}
              className={`${currentColors.card} ${currentColors.border} px-16 flex flex-row items-center justify-between border rounded-2xl p-6 shadow-lg mb-8`}
            >
              {/* Progression */}
              <div className="text-center">
                <p
                  className={`text-lg tracking-widest ${currentColors.text.secondary} mb-2`}
                >
                  Enfants Présents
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
                        (selectedClassRoomAttendances.filter(
                          (a) => a.status === "PRESENT"
                        ).length /
                          (selectedClassRoom._count.assignments || 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>
                <p
                  className={`text-base lg:text-lg tracking-wider ${currentColors.text.secondary} font-semibold mt-2`}
                >
                  {
                    selectedClassRoomAttendances.filter(
                      (a) => a.status === "PRESENT"
                    ).length
                  }
                  /{selectedClassRoom._count.assignments}
                </p>
              </div>

              {/* Filters & Actions */}
              <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
                <div className="flex flex-wrap gap-x-4 items-center justify-center text-lg tracking-wider">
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
                      Enfant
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
                            {/* Child Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  {attendance.child.profile_picture ? (
                                    <img
                                      src={attendance.child.profile_picture}
                                      alt={`${attendance.child.full_name}`}
                                      className="size-10 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`size-10 rounded-full flex items-center justify-center ${
                                        attendance.child.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-300"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      {attendance.child.gender === "H" ? (
                                        <CgBoy
                                          className={`size-6 text-white`}
                                        />
                                      ) : (
                                        <CgGirl
                                          className={`size-6 text-white`}
                                        />
                                      )}
                                    </div>
                                  )}
                                  <div
                                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                      attendance.child.gender === "H"
                                        ? "bg-blue-500"
                                        : "bg-pink-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {attendance.child.full_name}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Child Status */}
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
                                    ((button.title === "Check In" &&
                                      attendance.status === "PENDING") ||
                                      (button.title === "Check Out" &&
                                        !attendance.checkOutTime &&
                                        attendance.status === "PRESENT") ||
                                      (button.title === "Mark as Absent" &&
                                        attendance.status === "PENDING")) && (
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
        <CheckTimeModal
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

export default AdminClassroomAttendancesSection;
