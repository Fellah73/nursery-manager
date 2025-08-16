import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { classNamePerCategory } from "@/data/staticData";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  BookMarked,
  Edit3,
  GraduationCap,
  Grid3X3,
  Lock,
  Pen,
  Plus,
  Puzzle,
  Search,
  Square,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import CreateUserModal from "../../users/components/CreateUserModal";
import PasswordUpdateModal from "../../users/components/UpdatePasswordModal";
import UpdateProfileModal from "../../users/components/UpdateProfileModal";
import { CgBoy, CgGirl } from "react-icons/cg";

const TeachersManagementPage = () => {
  const { theme } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [teacherPerPage, setteacherPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [totalUsers, setTotalUsers] = useState(0);
  const [users, setUsers] = useState(null);
  const [filteredUsers, setFilteredUsers] = useState(null);
  const [searchedUsers, setSsearchedUsers] = useState(null);
  const [search, setSearch] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUpdated, setIsUpdated] = useState(true);
  const { user } = useUser();
  useEffect(() => {
    if (!user) return;
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/teachers?user_id=${user.id}&perPage=${teacherPerPage}&page=${currentPage}`,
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
          if (data.teachers.length == 0) {
            setMaxReached(true);
          } else {
            setUsers(data.teachers);
            setFilteredUsers(data.teachers);
            setTotalUsers(data.pagination.total);
            if (data.teachers.length * currentPage >= data.pagination.total) {
              setMaxReached(true);
            }
          }
          if (isUpdated === true) {
            setIsUpdated(false);
          }
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [user, currentPage, isUpdated]);

  // filter useEffect hooks
  useEffect(() => {
    if (!users) return;
    if (searchTerm !== "" && searchTerm.length < 4) return;
    if (search) {
      const searched = searchedUsers.filter((user) => {
        const matchesFilter =
          selectedFilter === "all" || user.speciality === selectedFilter;
        return matchesFilter;
      });
      setFilteredUsers(searched);
    } else {
      const filtered = users.filter((user) => {
        const matchesFilter =
          selectedFilter === "all" || user.speciality === selectedFilter;
        return matchesFilter;
      });
      setFilteredUsers(filtered);
    }
  }, [users, selectedFilter, searchTerm]);

  // search useEffect hook
  useEffect(() => {
    if (!users) return;
    if (!search) return;
    const searchLower = searchTerm.toLowerCase();
    if (searchLower.length < 3) return;
    setSelectedFilter("all");
    const searchedUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/teachers/search?search_query=${searchTerm}&only_admin=true&user_id=${user.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (!data.success) {
          console.error("Error searching users:", data.message);
        } else {
          setSsearchedUsers(data.teachers);
          setFilteredUsers(data.teachers);
        }
      } catch (error) {
        console.error("Error searching users:", error);
      }
    };
    searchedUsers();
  }, [users, searchTerm, search]);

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
      in_care: {
        little: "bg-slate-200 text-slate-800 border-slate-500",
        lot: "bg-blue-100 text-blue-800 border-blue-200",
      },
      spec: {
        BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
        PETIT: "bg-amber-100 text-amber-800 border-amber-300",
        MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
        GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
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
      in_care: {
        little: "bg-slate-500/40 text-slate-300 border-slate-700",
        lot: "bg-blue-700/40 text-blue-300 border-blue-600",
      },
      spec: {
        BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
        PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
        MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
        GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    },
  };

  const currentColors = colors[theme];

  const specLabels = {
    BEBE: classNamePerCategory.BEBE.classes[
      Math.floor(Math.random() * classNamePerCategory.BEBE.classes.length)
    ],
    PETIT:
      classNamePerCategory.PETIT.classes[
        Math.floor(Math.random() * classNamePerCategory.PETIT.classes.length)
      ],
    MOYEN:
      classNamePerCategory.MOYEN.classes[
        Math.floor(Math.random() * classNamePerCategory.MOYEN.classes.length)
      ],
    GRAND:
      classNamePerCategory.GRAND.classes[
        Math.floor(Math.random() * classNamePerCategory.GRAND.classes.length)
      ],
  };

  const getClaassCategoryIcon = (spec) => {
    switch (spec) {
      case "BEBE":
        return Baby;
      case "PETIT":
        return Puzzle;
      case "MOYEN":
        return PiLego;
      case "GRAND":
        return Pen;
      default:
        return null;
    }
  };

  const getInCareIcon = (childInCare) => {
    switch (childInCare > 0 && childInCare < 5) {
      case true:
        return Square;
      case false:
        return Grid3X3;
    }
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
                  <BookMarked
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Educateurs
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
                <span>Nouvel Educateur</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-8"
          >
            {users &&
              [
                {
                  label: "Total Profs",
                  value: totalUsers,
                  icon: GiGraduateCap,
                  color: "bg-emerald-200",
                  iconColor: "emerald-700",
                },
                {
                  label: "Légende des Classes",
                  type: "legend",
                  value: {
                    BEBE: {
                      label: "Bébé",
                      icon: Baby,
                      color: "text-indigo-500",
                    },
                    PETIT: {
                      label: "Petit",
                      icon: Puzzle,
                      color: "text-blue-500",
                    },
                    MOYEN: {
                      label: "Moyen",
                      icon: PiLego,
                      color: "text-green-500",
                    },
                    GRAND: {
                      label: "Grand",
                      icon: Pen,
                      color: "text-purple-500",
                    },
                  },
                  icon: BookMarked,
                  color: "bg-indigo-200",
                  iconColor: "indigo-700",
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover="hover"
                  className={`${currentColors.card} ${
                    currentColors.border
                  } border rounded-2xl p-6 ${
                    stat.type === "legend" ? "md:col-span-1" : ""
                  }`}
                >
                  {stat.type === "legend" ? (
                    // Légende des Classes Layout
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-xl ${
                              theme === "dark"
                                ? "bg-indigo-900/40"
                                : "bg-indigo-100"
                            }`}
                          >
                            <stat.icon
                              className={`size-6 ${
                                theme === "dark"
                                  ? "text-indigo-400"
                                  : "text-indigo-700"
                              }`}
                            />
                          </div>
                          <h3
                            className={`${currentColors.text.primary} text-lg font-semibold tracking-wider`}
                          >
                            {stat.label}
                          </h3>
                        </div>
                      </div>

                      {/* Classes Grid */}
                      <div className="col-span-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                        {Object.entries(stat.value).map(([key, classInfo]) => {
                          const IconComponent = classInfo.icon;
                          return (
                            <div
                              key={key}
                              className={`flex flex-row justify-between gap-x-2 items-center px-3 py-2 rounded-xl transition-all duration-200 ${
                                theme === "dark" &&
                                "bg-gray-900/50 hover:bg-gray-700/50"
                              } `}
                            >
                              {/* Icon */}
                              <div
                                className={`p-2 rounded-lg ${currentColors.spec[key]}`}
                              >
                                <IconComponent className={`size-5`} />
                              </div>

                              {/* Label */}

                              {/* Category Code */}
                              <span
                                className={`text-sm px-2 py-1 rounded-full mt-1 ${currentColors.spec[key]}`}
                              >
                                {classInfo.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    // Regular Stat Card Layout
                    <div className="flex items-center justify-between py-8">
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
                        className={`p-2 rounded-xl ${
                          theme === "dark" && `${stat.color}`
                        }`}
                      >
                        <stat.icon
                          className={`size-6 md:size-16 text-${stat.iconColor}`}
                        />
                      </div>
                    </div>
                  )}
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
                  placeholder="Rechercher par nom ou email..."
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
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Tous les categories</option>
                  <option value="BEBE">Bébe</option>
                  <option value="PETIT">Petit</option>
                  <option value="MOYEN">Moyen</option>
                  <option value="GRAND">Grand</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Users Table */}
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
                      Educateur
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Classe
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Nombre d'enfants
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
                    {filteredUsers &&
                      filteredUsers.map((user, index) => {
                        const SpecIcon = getClaassCategoryIcon(user.speciality);
                        const childInCare = Math.floor(Math.random() * 10 + 1);
                        const InCareIcon = getInCareIcon(childInCare);

                        const actionButtons = [
                          { icon: Edit3, title: "Modifier" },
                          {
                            icon: Lock,
                            title: "Réinitialiser mot de passe",
                          },
                        ];

                        return (
                          <motion.tr
                            key={user.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className={`${currentColors.hover} transition-all duration-200 cursor-pointer`}
                          >
                            {/* User Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  {user.profile_picture ? (
                                    <img
                                      src={user.profile_picture}
                                      alt={`${user.name} ${user.familyName}`}
                                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        user.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-300"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      <GraduationCap
                                        className={`w-6 h-6 text-white`}
                                      />
                                    </div>
                                  )}
                                  <div
                                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                      user.gender === "F"
                                        ? "bg-pink-500"
                                        : "bg-blue-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {user.name} {user.familyName}
                                  </p>
                                  <p
                                    className={`text-sm ${currentColors.text.secondary}`}
                                  >
                                    {user.email}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* CLASS CATEGORY */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <div
                                  className={`p-2 rounded-lg ${
                                    currentColors.spec[user.speciality] ??
                                    "bg-slate-500"
                                  } border`}
                                >
                                  {SpecIcon ? (
                                    <SpecIcon className="w-4 h-4" />
                                  ) : (
                                    <BookMarked className="w-4 h-4 text-white" />
                                  )}
                                </div>
                                <span
                                  className={`font-medium hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {specLabels[user.speciality] ??
                                    "Aucune affectation"}
                                </span>
                              </div>
                            </td>

                            {/* In Care */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <InCareIcon
                                  className={`w-5 h-5 ${
                                    childInCare > 0 && childInCare < 5
                                      ? "text-slate-500"
                                      : childInCare >= 5
                                      ? "text-blue-500"
                                      : "text-red-500"
                                  }`}
                                />
                                <span
                                  className={`px-3 py-1 rounded-full text-base tracking-wider font-medium border ${
                                    currentColors.in_care[
                                      childInCare > 0 && childInCare < 5
                                        ? "little"
                                        : "lot"
                                    ]
                                  }`}
                                >
                                  {childInCare} Enfants
                                </span>
                              </div>
                            </td>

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

                                      setSelectedUser(user);
                                      if (button.icon === Lock) {
                                        setShowModal(true);
                                      } else if (button.icon === Edit3) {
                                        setIsUpdated(false);
                                        setShowUpdateModal(true);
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
                  {(currentPage - 1) * teacherPerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * teacherPerPage, totalUsers)}
                </span>{" "}
                sur <span className="font-medium">{totalUsers}</span> résultats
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
      {showModal && (
        <PasswordUpdateModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          user={selectedUser}
        />
      )}
      {showUpdateModal && (
        <UpdateProfileModal
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          user={selectedUser}
          setIsUpdated={setIsUpdated}
        />
      )}
      {showCreateModal && (
        <CreateUserModal
          type={"teachers"}
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}
    </>
  );
};

export default TeachersManagementPage;
