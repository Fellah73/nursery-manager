import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Cake,
  CalendarIcon,
  ChevronRight,
  Crown,
  Mars,
  Plus,
  Search,
  Venus,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import CreateChildModal from "./createChildModal";

const ChildrenManagementPage = () => {
  const { theme } = useTheme();
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedAge, setSelectedAge] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [childrenPerPage, setChildrenPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxReached, setMaxReached] = useState(false);
  const [totalChildren, setTotalChildren] = useState(0);
  const [children, setChildren] = useState(null);
  const [filteredChildren, setFilteredChildren] = useState(null);
  const [searchedChildren, setSearchedChildren] = useState(null);
  const [search, setSearch] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isUpdated, setIsUpdated] = useState(true);
  const { user } = useUser();

  // Fetch children from the API
  useEffect(() => {
    if (!user) return;
    const fetchChildren = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/children?admin_id=${user.id}&perPage=${childrenPerPage}&page=${currentPage}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Error fetching children:", data.message);
        } else {
          if (data.children.length == 0) {
            setMaxReached(true);
          } else {
            setChildren(data.children);
            setFilteredChildren(data.children);
            setTotalChildren(data.pagination.total);
            if (data.children.length < childrenPerPage) {
              setMaxReached(true);
            }
          }
          if (isUpdated === true) {
            setIsUpdated(false);
          }
        }
      } catch (error) {
        console.error("Error fetching children:", error);
      }
    };
    fetchChildren();
  }, [user, currentPage, isUpdated]);

  // filter useEffect hooks
  useEffect(() => {
    if (!children) return;
    if (searchTerm !== "" && searchTerm.length < 4) return;
    if (search) {
      const searched = searchedChildren.filter((child) => {
        const matchesGender =
          selectedGender === "all" || child.gender === selectedGender;
        const matchesAge =
          selectedAge === "all" ||
          getAge(child.birth_date) === (selectedAge === "active");
        return (
          matchesGender &&
          matchesAge &&
          child.full_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      setFilteredChildren(searched);
    } else {
      const filtered = children.filter((child) => {
        const matchesGender =
          selectedGender === "all" || child.gender === selectedGender;
        const matchesAge =
          selectedAge === "all" ||
          getAge(child.birth_date) === selectedAge ||
          (selectedAge === "+" && getAge(child.birth_date) >= 5);
        return matchesGender && matchesAge;
      });
      setFilteredChildren(filtered);
    }
  }, [children, selectedAge, selectedGender, searchTerm]);

  // search useEffect hook
  useEffect(() => {
    if (!children) return;
    const searchLower = searchTerm.toLowerCase();
    if (searchLower.length < 3) return;
    setSelectedGender("all");
    setSelectedAge("all");
    const searchedChildren = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/children/search?name=${searchTerm}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (!data.success) {
          console.error("Error searching children:", data.message);
        } else {
          setSearchedChildren(data.children);
          setFilteredChildren(data.children);
        }
      } catch (error) {
        console.error("Error searching children:", error);
      }
    };
    searchedChildren();
  }, [children, searchTerm, search]);

  const colors = {
    light: {
      bg: "bg-pink-200",
      card: "bg-pink-100 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
        last: "text-pink-400",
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
      age: {
        2: "bg-emerald-100 text-emerald-800 border-emerald-200",
        3: "bg-amber-100 text-amber-800 border-amber-200",
        4: "bg-red-200 text-red-800 border-red-300",
        5: "bg-purple-100 text-purple-800 border-purple-200",
      },
      gender: {
        H: "bg-blue-100 text-blue-800 border-blue-400",
        F: "bg-pink-100 text-pink-800 border-pink-400",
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
        last: "text-gray-200",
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
      age: {
        2: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
        3: "bg-blue-900/40 text-blue-300 border-blue-700",
        4: "bg-red-600/40 text-red-300 border-red-700",
        5: "bg-purple-900/40 text-purple-300 border-purple-700",
      },
      gender: {
        H: "bg-blue-900/40 text-blue-300 border-blue-700",
        F: "bg-pink-900/40 text-pink-300 border-pink-700",
      },
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    },
  };

  const currentColors = colors[theme];

  const roleLabels = {
    H: "Garçon",
    F: "Fille",
  };

  const getGenderIcon = (gender) => {
    switch (gender) {
      case "H":
        return Mars;
      case "F":
        return Venus;
      default:
        return Crown;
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    };
    return date.toLocaleDateString("fr-FR", options).replace(/\//g, "-");
  };

  const getAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }
    return age;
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
                  <Baby
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Gestion des Enfants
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
                <span className="tracking-wider text-lg font-semibold">
                  Ajout Enfant
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 md:grid-cols-5 gap-4 md:gap-6 mb-8"
          >
            {children &&
              [
                {
                  label: "Male",
                  value: children
                    ? children.filter((child) => child.gender === "H").length
                    : 0,
                  icon: Mars,
                  color: "bg-emerald-200",
                  iconColor: "blue-700",
                },
                {
                  label: "Female",
                  value: children
                    ? children.filter((child) => child.gender === "F").length
                    : 0,
                  icon: Venus,
                  color: "bg-purple-300",
                  iconColor: "pink-700",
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
                        className={`${currentColors.text.secondary} text-xl md:text-2xl tracking-wider font-medium`}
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
                        className={`size-8 md:size-12 text-${stat.iconColor}`}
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
                  placeholder="Rechercher par nom ..."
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
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                  className={`p-4 tracking-wider font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Sexe</option>
                  <option value="H">Masculin</option>
                  <option value="F">Féminin</option>
                </select>

                <select
                  value={selectedAge}
                  onChange={(e) =>
                    setSelectedAge(
                      e.target.value === "all" || e.target.value === "+"
                        ? e.target.value
                        : Number(e.target.value)
                    )
                  }
                  className={`p-4 tracking-widest font-semibold rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50`}
                >
                  <option value="all">Age</option>
                  <option value="2">2 ans</option>
                  <option value="3">3 ans</option>
                  <option value="4">4 ans</option>
                  <option value="+">5 ans et plus</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Children Table */}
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
                      Enfant
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Sexe
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Age
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Date de Naissance
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                    >
                      Date d'Inscription
                    </th>
                    <th
                      className={`px-6 py-4 text-right font-semibold ${currentColors.text.primary}`}
                    >
                      Détails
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
                    {children &&
                      filteredChildren.map((child, index) => {
                        const RoleIcon = getGenderIcon(
                          child.gender ?? child.role
                        );

                        const actionButtons = [
                          { icon: ChevronRight, title: "Détails" },
                        ];

                        return (
                          <motion.tr
                            key={child.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className={`${currentColors.hover} transition-all duration-200 cursor-pointer`}
                          >
                            {/* Child Info */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  {child.profile_picture ? (
                                    <img
                                      src={child.profile_picture}
                                      alt={`${child.name} ${child.familyName}`}
                                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div
                                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        child.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-300"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      {child.gender === "H" ? (
                                        <CgBoy
                                          className={`w-6 h-6 text-white`}
                                        />
                                      ) : (
                                        <CgGirl
                                          className={`w-6 h-6 text-white`}
                                        />
                                      )}
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {child.full_name}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Gender */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <div
                                  className={`p-2 rounded-lg ${
                                    currentColors.gender[child.gender]
                                  } border`}
                                >
                                  <RoleIcon className="w-4 h-4" />
                                </div>
                                <span
                                  className={`font-medium hidden lg:block ${currentColors.text.primary}`}
                                >
                                  {roleLabels[child.gender]}
                                </span>
                              </div>
                            </td>

                            {/* Age */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-base tracking-wider font-medium border ${
                                    currentColors.age[
                                      getAge(child.birth_date) <= 5
                                        ? getAge(child.birth_date)
                                        : 5
                                    ]
                                  }`}
                                >
                                  {getAge(child.birth_date ?? Date.now())} ans
                                </span>
                              </div>
                            </td>

                            {/* Birth Date */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <Cake className="w-5 h-5 text-pink-600" />
                                <span
                                  className={`font-medium ${currentColors.text.last}`}
                                >
                                  {formatDate(child.birth_date ?? Date.now())}
                                </span>
                              </div>
                            </td>

                            {/* Registration Date */}
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <CalendarIcon className="w-5 h-5 text-gray-400" />
                                <span
                                  className={`font-medium ${currentColors.text.primary}`}
                                >
                                  {formatDate(child.entry_date ?? Date.now())}
                                </span>
                              </div>
                            </td>

                            {/* Détails */}
                            <td className="px-6 py-4">
                              <div className="grid grid-cols-1 gap-y-2 justify-center items-center lg:flex lg:flex-row lg:justify-end lg:space-x-4">
                                {actionButtons.map((button, btnIndex) => (
                                  <motion.a
                                    href={`/dashboard/children/${child.id}`}
                                    key={btnIndex}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`p-2 rounded-lg flex items-center justify-center ${currentColors.button.secondary}`}
                                    title={button.title}
                                  >
                                    <button.icon className="size-4 lg:size-5" />
                                  </motion.a>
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
                  {(currentPage - 1) * childrenPerPage + 1}
                </span>{" "}
                à{" "}
                <span className="font-medium">
                  {Math.min(currentPage * childrenPerPage, totalChildren)}
                </span>{" "}
                sur <span className="font-medium">{totalChildren}</span>{" "}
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

      {showCreateModal && (
        <CreateChildModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          setIsUpdated={setIsUpdated}
        />
      )}
    </>
  );
};

export default ChildrenManagementPage;
