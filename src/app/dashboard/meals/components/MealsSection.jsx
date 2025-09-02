import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  BookMarked,
  Frown,
  GraduationCap,
  Pen,
  Puzzle,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaPeopleGroup, FaPeopleRobbery } from "react-icons/fa6";
import { GiMeal } from "react-icons/gi";
import { PiLego } from "react-icons/pi";

const MealsManagmentPage = () => {
  const { theme } = useTheme();
  const [teacherPerPage, setteacherPerPage] = useState(4);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [totalUsers, setTotalUsers] = useState(0);
  const [users, setUsers] = useState(null);
  const [filteredUsers, setFilteredUsers] = useState(null);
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
            if (currentPage >= data.pagination.pages) {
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
        little: "bg-yellow-200 text-yellow-800 border-yellow-500",
        lot: "bg-green-100 text-green-800 border-green-200",
        empty: "bg-slate-100 text-slate-800 border-slate-200",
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
        little: "bg-yellow-500/40 text-yellow-300 border-yellow-700",
        lot: "bg-green-700/40 text-green-300 border-green-600",
        empty: "bg-gray-700/40 text-gray-300 border-gray-600",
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

  const getClassCategoryIcon = (spec) => {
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
        return Pen;
    }
  };

  const getInCareIcon = (childInCare) => {
    if (childInCare === 0) return Frown;
    if (childInCare > 0 && childInCare < 5) {
      return User;
    } else if (childInCare >= 5 && childInCare < 10) {
      return FaPeopleRobbery;
    } else {
      return FaPeopleGroup;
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
                  <GiMeal
                    className={`size-10 md:size-16 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-4xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Repas
                  </h1>
                </div>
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
                        const SpecIcon = getClassCategoryIcon(
                          user.classroom?.category
                        );
                        const childInCare = user.classroom?._count?.assignments;
                        const InCareIcon = getInCareIcon(childInCare || 0);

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
                                    currentColors.spec[
                                      user.classroom?.category || "PETIT"
                                    ]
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
                                  {user.classroom?.name || "Aucune classe"}
                                </span>
                              </div>
                            </td>

                            {/* In Care */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <InCareIcon
                                  className={`w-5 h-5 ${
                                    childInCare > 0 && childInCare < 5
                                      ? "text-yellow-500"
                                      : childInCare >= 5
                                      ? "text-green-500"
                                      : "text-slate-500"
                                  }`}
                                />
                                <span
                                  className={`px-3 py-1 rounded-full text-base tracking-wider font-medium border ${
                                    currentColors.in_care[
                                      childInCare > 0 && childInCare < 5
                                        ? "little"
                                        : childInCare >= 5
                                        ? "lot"
                                        : "empty"
                                    ]
                                  }`}
                                >
                                  {childInCare || 0} Enfants
                                </span>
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
    </>
  );
};

export default MealsManagmentPage;
