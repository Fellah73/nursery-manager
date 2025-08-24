import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Check,
  ChevronRight,
  Edit3,
  Landmark,
  Plus,
  PlusCircle,
  SchoolIcon,
  Search,
  Trash,
  User,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  BiSolidCircle,
  BiSolidCircleHalf,
  BiSolidCircleQuarter,
  BiSolidCircleThreeQuarter,
} from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import { default as ClassRoomModal } from "./createClassRoomModal";
import DeleteClassRoomModal from "./deleteClassConfirmationModal";
import { FaCircle, FaRegCircle } from "react-icons/fa";

const ClassRoomManagementPage = () => {
  const { theme } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [userPerPage, setUserPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [tookedClassrooms, setTookedClassrooms] = useState(0);
  const [totalClassrooms, setTotalClassrooms] = useState(0);
  const [classrooms, setClassrooms] = useState(null);
  const [filteredClassrooms, setFilteredClassrooms] = useState(null);
  const [availibilyFilter, setAvailibilyFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortSense, setSortSense] = useState("+");
  const [searchedClassrooms, setSearchedClassrooms] = useState(null);
  const [search, setSearch] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedClassRoom, setSelectedClassRoom] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const { user } = useUser();
  // initial fetch
  useEffect(() => {
    if (!user) return;
    if (!isUpdated) return;
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/classes?admin_id=${user.id}&perPage=${userPerPage}&page=${currentPage}`,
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
          if (data.classrooms.length == 0) {
            setMaxReached(true);
          } else {
            setClassrooms(data.classrooms);
            setFilteredClassrooms(data.classrooms);
            setTotalClassrooms(data.pagination.total);
            setTookedClassrooms(data.pagination.tooked);
            if (currentPage >= data.pagination.pages) {
              setMaxReached(true);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [user, currentPage, isUpdated]);

  // filter
  useEffect(() => {
    if (!classrooms) return;
    if (searchTerm !== "" && searchTerm.length < 4) return;
    if (search) {
      const searched = searchedClassrooms.filter((classroom) => {
        const matchesStatus =
          selectedStatus === "all" ||
          classroom.isActive === (selectedStatus === "active");
        const matchesFilter =
          selectedFilter === "all" || classroom.role === selectedFilter;
        return matchesStatus && matchesFilter;
      });
      setSearchedClassrooms(searched);
    } else {
      const filtredClassRooms = classrooms.filter((classroom) => {
        const matchesAvailibikity =
          availibilyFilter === "all" ||
          (classroom._count.assignments === 0) ===
            (availibilyFilter === "dispo");
        const matchesCategory =
          categoryFilter === "all" || classroom.category === categoryFilter;

        return matchesAvailibikity && matchesCategory;
      });
      setFilteredClassrooms(filtredClassRooms);
    }
  }, [classrooms, availibilyFilter, categoryFilter, searchTerm]);

  // sort
  useEffect(() => {
    if (!filteredClassrooms) return;
    const sortedClassrooms = [...filteredClassrooms].sort((a, b) => {
      const aCount = a._count.assignments;
      const bCount = b._count.assignments;
      if (sortSense === "+") {
        return aCount - bCount;
      } else {
        return bCount - aCount;
      }
    });
    setFilteredClassrooms(sortedClassrooms);
  }, [sortSense]);

  // search
  useEffect(() => {
    if (!classrooms) return;
    if (!search) return;
    const searchLower = searchTerm.toLowerCase();
    if (searchLower.length < 3) return;
    setSelectedFilter("all");
    setSelectedStatus("all");
    const searchedUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/classes/search?name=${searchTerm}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (data.success) {
          setSearchedClassrooms(data.classRooms);
          setFilteredClassrooms(data.classRooms);
        }
      } catch (error) {
        console.error("Error searching users:", error);
      }
    };
    searchedUsers();
  }, [classrooms, searchTerm, search]);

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
                  <SchoolIcon
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Classes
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
                <span className="tracking-wider">Nouvelle Classe</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-8"
          >
            {classrooms &&
              [
                {
                  label: "Total Classes",
                  value: totalClassrooms,
                  icon: Landmark,
                  color: "bg-cyan-200",
                  iconColor: "cyan-700",
                },
                {
                  label: "Classes Disponibles",
                  value: totalClassrooms - tookedClassrooms,
                  icon: Check,
                  color: "bg-green-200",
                  iconColor: "green-700",
                },
                {
                  label: "Classes Occupées",
                  value: tookedClassrooms,
                  icon: X,
                  color: "bg-red-300",
                  iconColor: "red-700",
                },
                {
                  label: "Total Enfants",
                  value: classrooms.reduce(
                    (acc, classroom) => acc + classroom._count.assignments,
                    0
                  ),
                  icon: CgBoy,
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

          {/* Filters and Search */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg mb-8`}
          >
            <div className="flex flex-col lg:flex-row items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <button
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full focus:outline-none hover:cursor-pointer transition-colors`}
                  aria-label="Search"
                  onClick={() => {
                    setSearch(true);
                  }}
                >
                  <Search
                    className={`w-5 h-5 ${currentColors.text.secondary}`}
                  />
                </button>
                <input
                  type="text"
                  placeholder="Rechercher par nom ou catégorie..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-[500px] md:w-[400px] pl-10 pr-4 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                />
                {/* Clear button */}
                {searchTerm && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setSearchTerm("");
                      setSearch(false);
                    }}
                    className={` absolute right-14 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-colors`}
                    aria-label="Clear search"
                  >
                    <X
                      className={`size-8 ${
                        theme === "dark" ? "text-white" : "text-gray-700"
                      }`}
                      aria-hidden="true"
                    />
                  </motion.button>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-x-4 items-center justify-center">
                <select
                  value={availibilyFilter}
                  onChange={(e) => setAvailibilyFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Tous les Classes</option>
                  <option value="dispo">Disponible</option>
                  <option value="indispo">Occupées</option>
                </select>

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
                  <option value="+">Tri par enfants</option>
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
                      className={`px-6 py-4 text-start font-semibold ${currentColors.text.primary}`}
                    >
                      Nombre d'enfants
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Capacité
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
                    {filteredClassrooms &&
                      filteredClassrooms.map((classRoom, index) => {
                        const CategoryIcon = getCategoryIcon(
                          classRoom.category
                        );
                        const CapacityIcon = getRatioIcon(
                          classRoom._count.assignments,
                          classRoom.capacity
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
                          { icon: Edit3, title: "Modifier" },
                          {
                            icon: Trash,
                            title: "Supprimer",
                          },
                          {
                            icon: ChevronRight,
                            title: "Consulter",
                          },
                        ];

                        return (
                          <motion.tr
                            key={classRoom.id}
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
                                      currentColors.category[classRoom.category]
                                    } ring-2 ring-white shadow-lg`}
                                  >
                                    {classRoom.category && (
                                      <CategoryIcon className={`w-6 h-6`} />
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {classRoom.name}
                                  </p>
                                  <p
                                    className={`text-sm ${currentColors.text.secondary}`}
                                  >
                                    {classRoom.ageMin} - {classRoom.ageMax}{" "}
                                    {classRoom.category === "BEBE"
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
                                  {classRoom.teacher.profile_picture ? (
                                    <img
                                      src={classRoom.teacher.profile_picture}
                                      alt={`${classRoom.teacher.name} ${classRoom.teacher.familyName}`}
                                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        theme === "dark"
                                          ? "bg-gray-700"
                                          : "bg-pink-200"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      <Users
                                        className={`w-6 h-6 ${currentColors.text.accent}`}
                                      />
                                    </div>
                                  )}
                                  <div
                                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                      user.gender === "H"
                                        ? "bg-blue-500"
                                        : "bg-pink-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {classRoom.teacher.name}{" "}
                                    {classRoom.teacher.familyName}
                                  </p>
                                  <p
                                    className={`text-sm ${currentColors.text.secondary}`}
                                  >
                                    {classRoom.teacher.email}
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
                                        classRoom._count.assignments,
                                        classRoom.capacity
                                      )
                                    ]
                                  } border`}
                                >
                                  <CapacityIcon className="size-6" />
                                </div>
                                <span
                                  className={`font-semibold text-lg tracking-wide hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {classRoom._count.assignments}
                                </span>
                              </div>
                            </td>

                            {/* capacity */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <User
                                  className={`hidden md:block size-5 lg:size-7 ${currentColors.text.secondary}`}
                                />

                                <span
                                  className={`px-3 py-1 rounded-full text-base tracking-wider font-medium border ${currentColors.text.primary} ${currentColors.border}`}
                                >
                                  {classRoom.capacity}
                                </span>
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-4">
                                {actionButtons.map(
                                  (button, btnIndex) =>
                                    !(
                                      button.title === "Supprimer" &&
                                      classRoom._count.assignments != 0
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
                                          setSelectedClassRoom(classRoom);
                                          if (button.icon === Edit3) {
                                            setShowUpdateModal(true);
                                          } else if (
                                            button.title === "Supprimer"
                                          ) {
                                            console.log(
                                              "Delete action clicked"
                                            );

                                            setShowDeleteModal(true);
                                          } else if (
                                            button.icon === ChevronRight
                                          ) {
                                            window.location.href = `/dashboard/classes/${classRoom.id}/management`;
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
                  {(currentPage - 1) * userPerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * userPerPage, totalClassrooms)}
                </span>{" "}
                sur <span className="font-medium">{totalClassrooms}</span>{" "}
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

      {showUpdateModal && (
        <ClassRoomModal
          type="update"
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          classRoom={selectedClassRoom}
          setIsUpdated={setIsUpdated}
        />
      )}
      {showCreateModal && (
        <ClassRoomModal
          type="create"
          isOpen={showCreateModal}
          classRoom={null}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}
      {showDeleteModal && (
        <DeleteClassRoomModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          classroom={selectedClassRoom}
          setIsUpdated={setIsUpdated}
        />
      )}
    </>
  );
};

export default ClassRoomManagementPage;
