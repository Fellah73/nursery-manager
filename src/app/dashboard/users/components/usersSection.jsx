import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  BanIcon,
  CheckCircle,
  CheckIcon,
  Crown,
  Edit3,
  Lock,
  Plus,
  Search,
  Shield,
  ShieldMinus,
  ShieldPlus,
  Users,
  X,
  XCircleIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MdBlock } from "react-icons/md";
import CreateUserModal from "./CreateUserModal";
import PasswordUpdateModal from "./UpdatePasswordModal";
import UpdateProfileModal from "./UpdateProfileModal";

const UserManagementPage = () => {
  const { theme } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [userPerPage, setUserPerPage] = useState(5);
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
          `http://localhost:3001/users?admin_id=${user.id}&perPage=${userPerPage}&page=${currentPage}`,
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
          if (data.users.length == 0) {
            setMaxReached(true);
          } else {
            setUsers(data.users);
            setFilteredUsers(data.users);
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

  // filter useEffect hooks
  useEffect(() => {
    if (!users) return;
    if (searchTerm !== "" && searchTerm.length < 4) return;
    if (search) {
      const searched = searchedUsers.filter((user) => {
        const matchesStatus =
          selectedStatus === "all" ||
          user.isActive === (selectedStatus === "active");
        const matchesFilter =
          selectedFilter === "all" || user.role === selectedFilter;
        return matchesStatus && matchesFilter;
      });
      setFilteredUsers(searched);
    } else {
      const filtered = users.filter((user) => {
        const matchesStatus =
          selectedStatus === "all" ||
          user.isActive === (selectedStatus === "active");
        const matchesFilter =
          selectedFilter === "all" || user.role === selectedFilter;
        return matchesStatus && matchesFilter;
      });
      setFilteredUsers(filtered);
    }
  }, [users, selectedStatus, selectedFilter, searchTerm]);

  // search useEffect hook
  useEffect(() => {
    if (!users) return;
    if (!search) return;
    const searchLower = searchTerm.toLowerCase();
    if (searchLower.length < 3) return;
    setSelectedFilter("all");
    setSelectedStatus("all");
    const searchedUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/users/search?search_query=${searchTerm}&only_admin=true&admin_id=${user.id}`,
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
          setSsearchedUsers(data.users);
          setFilteredUsers(data.users);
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
      status: {
        active: "bg-emerald-100 text-emerald-800 border-emerald-200",
        inactive: "bg-red-100 text-red-800 border-red-200",
      },
      role: {
        SUPER_ADMIN: "bg-purple-100 text-purple-800 border-purple-400",
        ADMIN: "bg-blue-100 text-blue-800 border-blue-400",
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
      status: {
        active: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
        inactive: "bg-red-700/40 text-red-300 border-red-600",
      },
      role: {
        SUPER_ADMIN: "bg-purple-900/40 text-purple-300 border-purple-700",
        ADMIN: "bg-blue-900/40 text-blue-300 border-blue-700",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    },
  };

  const currentColors = colors[theme];

  const roleLabels = {
    SUPER_ADMIN: "Super Admin",
    ADMIN: "Administrateur",
  };

  const statusLabels = {
    active: "Actif",
    inactive: "Inactif",
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "SUPER_ADMIN":
        return Crown;
      case "ADMIN":
        return Shield;
      default:
        return Users;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case true:
        return CheckCircle;
      case false:
        return MdBlock;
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

  const handleUpdateUserStatus = async (userId, isActive) => {
    try {
      const response = await fetch(
        `http://localhost:3001/users/${userId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            admin_id: user.id,
            status: isActive ? "disable" : "enable",
          }),
        }
      );

      const data = await response.json();

      if (!data.success) {
        console.error("Error updating user status:", data.message);
      } else {
        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === userId ? { ...u, isActive: !isActive } : u
          )
        );
        setFilteredUsers((prevFiltered) =>
          prevFiltered.map((u) =>
            u.id === userId ? { ...u, isActive: !isActive } : u
          )
        );
      }
    } catch (error) {
      console.error("Error updating user status:", error);
    }
  };

  const handleUpdateUserGrade = async (userId, grade) => {
    try {
      const response = await fetch(
        `http://localhost:3001/users/${userId}/grade`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            admin_id: user.id,
            grade: grade === "SUPER_ADMIN" ? "ADMIN" : "SUPER_ADMIN",
          }),
        }
      );

      const data = await response.json();

      if (!data.success) {
        console.error("Error updating user status:", data.message);
      } else {
        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  role: grade === "SUPER_ADMIN" ? "ADMIN" : "SUPER_ADMIN",
                }
              : u
          )
        );
        setFilteredUsers((prevFiltered) =>
          prevFiltered.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  role: grade === "SUPER_ADMIN" ? "ADMIN" : "SUPER_ADMIN",
                }
              : u
          )
        );
      }
    } catch (error) {
      console.error("Error updating user status:", error);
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
                  <Users
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Utilisateurs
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
                <span>Nouvel Utilisateur</span>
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
                  label: "Total Utilisateurs",
                  value: totalUsers,
                  icon: Users,
                  color: "bg-emerald-200",
                  iconColor: "emerald-700",
                },
                {
                  label: "Super Admin",
                  value: users.filter(
                    (u) => u.isActive === true && u.role === "SUPER_ADMIN"
                  ).length,
                  icon: ShieldPlus,
                  color: "bg-purple-300",
                  iconColor: "purple-700",
                },
                {
                  label: "Admin",
                  value: users.filter(
                    (u) => u.isActive === true && u.role === "ADMIN"
                  ).length,
                  icon: Shield,
                  color: "bg-blue-200",
                  iconColor: "blue-700",
                },
                {
                  label: "Désactivés",
                  value: users.filter((u) => u.isActive === false).length,
                  icon: XCircleIcon,
                  color: "bg-red-300",
                  iconColor: "red-700",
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
                  <option value="all">Tous les rôles</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                  <option value="ADMIN">Administrateur</option>
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className={`p-4 tracking-widest font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Tous les statuts</option>
                  <option value="active">Actif</option>
                  <option value="inactive">Inactif</option>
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
                {/* table header */}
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
                      Utilisateur
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Rôle
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Statut
                    </th>
                    <th
                      className={`px-6 py-4 text-right font-semibold ${currentColors.text.primary}`}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>

                {/* table body */}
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
                        const RoleIcon = getRoleIcon(user.role);
                        const StatusIcon = getStatusIcon(user.isActive);

                        const actionButtons = [
                          { icon: Edit3, title: "Modifier" },
                          {
                            icon: Lock,
                            title: "Réinitialiser mot de passe",
                          },
                          {
                            icon:
                              user.role === "ADMIN" ? ShieldPlus : ShieldMinus,
                            title:
                              user.role === "ADMIN" ? "Grader" : "Rétrograder",
                          },
                          {
                            icon: user.isActive ? BanIcon : CheckIcon,
                            title: user.isActive ? "Désactiver" : "Activer",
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
                                      user.isActive
                                        ? "bg-green-500"
                                        : "bg-red-500"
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

                            {/* Role */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <div
                                  className={`p-2 rounded-lg ${
                                    currentColors.role[user.role]
                                  } border`}
                                >
                                  <RoleIcon className="w-4 h-4" />
                                </div>
                                <span
                                  className={`font-medium hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {roleLabels[user.role]}
                                </span>
                              </div>
                            </td>

                            {/* Status */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <StatusIcon
                                  className={`w-5 h-5 ${
                                    user.isActive
                                      ? "text-green-500"
                                      : "text-red-500"
                                  }`}
                                />
                                <span
                                  className={`px-3 py-1 rounded-full text-base tracking-wider font-medium border ${
                                    currentColors.status[
                                      user.isActive ? "active" : "inactive"
                                    ]
                                  }`}
                                >
                                  {
                                    statusLabels[
                                      user.isActive ? "active" : "inactive"
                                    ]
                                  }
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
                                      } else if (
                                        button.icon === BanIcon ||
                                        button.icon === CheckIcon
                                      ) {
                                        await handleUpdateUserStatus(
                                          user.id,
                                          user.isActive
                                        );
                                      } else if (
                                        button.icon === ShieldPlus ||
                                        button.icon === ShieldMinus
                                      ) {
                                        await handleUpdateUserGrade(
                                          user.id,
                                          user.role
                                        );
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
                  {(currentPage - 1) * userPerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * userPerPage, totalUsers)}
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
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}
    </>
  );
};

export default UserManagementPage;
