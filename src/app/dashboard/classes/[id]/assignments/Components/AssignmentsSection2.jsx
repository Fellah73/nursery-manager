import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  BarChart3,
  Building,
  Check,
  Download,
  History,
  Plus,
  Settings,
  Upload,
  Users,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import ChildrenAssignmentsSection from "./childrenAssignmentsSection";

const ClassAssignmentsPageTwo = ({ classId }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [classRoomInfo, setClassRoomInfo] = useState(null);
  const [activeTab, setActiveTab] = useState("history");
  const [isUpdated, setIsUpdated] = useState(false);

  useEffect(() => {
    console.log("ClassAssignmentsPageTwo mounted with classId:", classId);
  }, [classId]);

  // Fetch class data based on classId
  useEffect(() => {
    if (!classId || !currentUser) return;
    if (!isUpdated && classRoomInfo) return;
    const getClassData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/classes/${classId}?admin_id=${currentUser.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch class data");
        }
        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message || "Failed to fetch class data");
        } else {
          setClassRoomInfo(data.classroom);
        }
      } catch (error) {
        console.error("Error fetching class data:", error);
      }
    };

    if (classId) {
      getClassData();
    }
  }, [classId, currentUser, isUpdated]);

  const [assignedChildren, setAssignedChildren] = useState([
    {
      id: 1,
      name: "Emma Martin",
      familyName: "Martin",
      age: 3,
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-01-15",
      status: "Actif",
      gender: "F",
    },
    {
      id: 2,
      name: "Lucas Petit",
      familyName: "Petit",
      age: 4,
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-02-01",
      status: "Actif",
      gender: "M",
    },
    {
      id: 3,
      name: "Sophie Bernard",
      familyName: "Bernard",
      age: 3,
      photo:
        "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-01-20",
      status: "Actif",
      gender: "F",
    },
  ]);

  const colors = {
    light: {
      bg: "bg-gradient-to-br from-pink-100 via-pink-50 to-white",
      card: "bg-white/80 backdrop-blur-xl",
      border: "border-pink-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
        secondary:
          "bg-pink-100 hover:bg-pink-200 text-gray-700 border border-pink-200",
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
      hover: "hover:shadow-xl hover:shadow-emerald-100/50",
      input:
        "bg-white/70 border-pink-200 focus:border-emerald-500 focus:ring-emerald-500",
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

  // Données simulées pour l'historique
  const historyData = [
    {
      id: 1,
      action: "Ajout",
      childName: "Emma Martin",
      date: "2024-01-15",
      user: "Marie Dubois",
      details: "Assignée depuis la liste d'attente",
    },
    {
      id: 2,
      action: "Transfert",
      childName: "Paul Leroy",
      date: "2024-01-10",
      user: "Sophie Laurent",
      details: "Transféré vers Classe des Moyens",
    },
    {
      id: 3,
      action: "Retrait",
      childName: "Julie Durand",
      date: "2024-01-05",
      user: "Marie Dubois",
      details: "Déménagement famille",
    },
  ];

  if (!classRoomInfo) {
    return <div>Loading...</div>;
  }

  const CategoryIcon = getCategoryIcon(classRoomInfo.category);

  return (
    <div
      className={`h-[3000px] ${currentColors.bg} p-6 transition-all duration-500`}
    >
      <div className="max-w-5xl md:max-w-7xl mx-auto">
        {/* Header - Style adapté à votre dashboard */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={`p-3 rounded-2xl ${
                  currentColors.category[classRoomInfo.category]
                } ${currentColors.border} border shadow-lg`}
              >
                {classRoomInfo && (
                  <CategoryIcon
                    className={`size-8 md:size-12 ${
                      currentColors.category[classRoomInfo.category]
                    } bg-transparent`}
                  />
                )}
              </div>
              <div>
                <h1
                  className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                >
                  Classe {classRoomInfo.name}
                </h1>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl ${currentColors.button.primary} font-medium shadow-lg flex items-center space-x-2`}
            >
              <Plus className="size-5 md:size-8" />
              <span className="tracking-wider">Nouvelle Classe</span>
            </motion.button>
          </div>
        </div>

        {/* Stats Cards - Style de votre dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {[
            {
              label: "Enfants assignés",
              value: classRoomInfo._count.assignments,
              icon: Users,
              color: "bg-cyan-200",
              iconColor: "cyan-700",
            },
            {
              label: "Places disponibles",
              value: classRoomInfo.capacity - classRoomInfo._count.assignments,
              icon: Check,
              color: "bg-green-200",
              iconColor: "green-700",
            },
            {
              label: "Capacité totale",
              value: classRoomInfo.capacity,
              icon: Building,
              color: "bg-blue-300",
              iconColor: "blue-700",
            },
            {
              label: "Taux d'occupation",
              value: `${Math.round(
                (classRoomInfo._count.assignments / classRoomInfo.capacity) *
                  100
              )}%`,
              icon: BarChart3,
              color: "bg-purple-200",
              iconColor: "purple-700",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg transition-all duration-300`}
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
                  className={`p-2 rounded-xl ${
                    theme === "dark" ? `${stat.color}` : stat.color
                  }`}
                >
                  <stat.icon
                    className={`size-6 md:size-9 text-${stat.iconColor}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Informations détaillées de la classe */}
        <div
          className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg mb-8`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center space-x-4">
              <div className="relative">
                {classRoomInfo.teacher.profile_picture ? (
                  <img
                    src={classRoomInfo.teacher.profile_picture}
                    alt={`${classRoomInfo.teacher.name} ${classRoomInfo.teacher.familyName}`}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-lg"
                  />
                ) : (
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      theme === "dark" ? "bg-gray-700" : "bg-pink-200"
                    } ring-2 ring-white shadow-lg`}
                  >
                    <Users className={`w-8 h-8 ${currentColors.text.accent}`} />
                  </div>
                )}
                <div
                  className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
                    classRoomInfo.teacher.gender === "M"
                      ? "bg-blue-500"
                      : "bg-pink-500"
                  }`}
                />
              </div>
              <div>
                <p className={`text-sm ${currentColors.text.secondary}`}>
                  Eduacteur assigné
                </p>
                <p className={`font-semibold ${currentColors.text.primary}`}>
                  {classRoomInfo.teacher.name}{" "}
                  {classRoomInfo.teacher.familyName}
                </p>
                <p className={`text-sm ${currentColors.text.secondary}`}>
                  {classRoomInfo.teacher.email}
                </p>
              </div>
            </div>

            <div className="text-center">
              <p
                className={`text-lg tracking-wider ${currentColors.text.secondary} mb-2`}
              >
                Tranche d'âge
              </p>
              <span
                className={`inline-block px-4 py-2 rounded-3xl text-base font-medium border ${
                  currentColors.category[classRoomInfo.category]
                }`}
              >
                {classRoomInfo.ageMin} - {classRoomInfo.ageMax}{" "}
                {classRoomInfo.category === "BEBE" ? "mois" : "ans"}
              </span>
            </div>

            <div className="text-center">
              <p
                className={`text-lg tracking-widest ${currentColors.text.secondary} mb-2`}
              >
                Occupation
              </p>
              <div
                className={`w-full ${
                  currentColors.category[classRoomInfo.category]
                } rounded-full h-3`}
              >
                <div
                  className={`${
                    colors[theme === "light" ? "dark" : "light"].category[
                      classRoomInfo.category
                    ]
                  } h-3 rounded-full transition-all duration-300`}
                  style={{
                    width: `${
                      (classRoomInfo._count.assignments /
                        classRoomInfo.capacity) *
                      100
                    }%`,
                  }}
                />
              </div>
              <p
                className={`text-base tracking-wider ${currentColors.text.secondary} font-semibold mt-2`}
              >
                {classRoomInfo._count.assignments}/{classRoomInfo.capacity}{" "}
                enfants
              </p>
            </div>
          </div>
        </div>

        <ChildrenAssignmentsSection
          classRoomInfo={classRoomInfo}
          currentColors={currentColors}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          theme={theme}
          setIsUpdated={setIsUpdated}
        />

        {/* Section onglets */}
        <div
          className={`${currentColors.card} ${currentColors.border} hidden border rounded-2xl shadow-lg`}
        >
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "history", label: "Historique", icon: History },
                { id: "stats", label: "Statistiques", icon: BarChart3 },
                { id: "actions", label: "Actions en masse", icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-base tracking-wider transition-colors ${
                    activeTab === tab.id
                      ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                      : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "history" && (
              <div>
                <h4
                  className={`text-lg font-semibold ${currentColors.text.primary} mb-4`}
                >
                  Historique des assignements
                </h4>
                <div className="space-y-4">
                  {historyData.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start space-x-4 p-4 ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                      } rounded-xl`}
                    >
                      <div
                        className={`p-2 rounded-lg ${
                          item.action === "Ajout"
                            ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                            : item.action === "Transfert"
                            ? "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
                            : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                        }`}
                      >
                        {item.action === "Ajout" ? (
                          <Plus className="w-4 h-4" />
                        ) : item.action === "Transfert" ? (
                          <ArrowRight className="w-4 h-4" />
                        ) : (
                          <X className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5
                            className={`font-medium ${currentColors.text.primary}`}
                          >
                            {item.action} - {item.childName}
                          </h5>
                          <span
                            className={`text-sm ${currentColors.text.secondary}`}
                          >
                            {item.date}
                          </span>
                        </div>
                        <p
                          className={`text-sm ${currentColors.text.secondary} mt-1`}
                        >
                          Par {item.user} • {item.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "stats" && (
              <div>
                <h4
                  className={`text-lg font-semibold ${currentColors.text.primary} mb-6`}
                >
                  Statistiques de la classe
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Répartition par âge */}
                  <div
                    className={`p-6 ${
                      theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                    } rounded-xl`}
                  >
                    <h5
                      className={`font-semibold ${currentColors.text.primary} mb-4`}
                    >
                      Répartition par âge
                    </h5>
                    <div className="space-y-3">
                      {[2, 3, 4].map((age) => {
                        const count = assignedChildren.filter(
                          (child) => child.age === age
                        ).length;
                        const percentage =
                          assignedChildren.length > 0
                            ? (count / assignedChildren.length) * 100
                            : 0;
                        return (
                          <div key={age}>
                            <div className="flex justify-between mb-1">
                              <span
                                className={`text-sm ${currentColors.text.secondary}`}
                              >
                                {age} ans
                              </span>
                              <span
                                className={`text-sm ${currentColors.text.primary} font-medium`}
                              >
                                {count}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-emerald-400 to-teal-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Répartition par genre */}
                  <div
                    className={`p-6 ${
                      theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                    } rounded-xl`}
                  >
                    <h5
                      className={`font-semibold ${currentColors.text.primary} mb-4`}
                    >
                      Répartition par genre
                    </h5>
                    <div className="space-y-3">
                      {[
                        {
                          label: "Filles",
                          gender: "F",
                          color: "from-pink-400 to-rose-500",
                        },
                        {
                          label: "Garçons",
                          gender: "M",
                          color: "from-blue-400 to-indigo-500",
                        },
                      ].map((item) => {
                        const count = assignedChildren.filter(
                          (child) => child.gender === item.gender
                        ).length;
                        const percentage =
                          assignedChildren.length > 0
                            ? (count / assignedChildren.length) * 100
                            : 0;
                        return (
                          <div key={item.gender}>
                            <div className="flex justify-between mb-1">
                              <span
                                className={`text-sm ${currentColors.text.secondary}`}
                              >
                                {item.label}
                              </span>
                              <span
                                className={`text-sm ${currentColors.text.primary} font-medium`}
                              >
                                {count}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div
                                className={`bg-gradient-to-r ${item.color} h-2 rounded-full transition-all duration-300`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Évolution mensuelle */}
                  <div
                    className={`p-6 ${
                      theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                    } rounded-xl`}
                  >
                    <h5
                      className={`font-semibold ${currentColors.text.primary} mb-4`}
                    >
                      Évolution mensuelle
                    </h5>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${currentColors.text.secondary}`}
                        >
                          Janvier
                        </span>
                        <span
                          className={`text-sm ${currentColors.text.primary} font-medium`}
                        >
                          +2
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${currentColors.text.secondary}`}
                        >
                          Février
                        </span>
                        <span
                          className={`text-sm ${currentColors.text.primary} font-medium`}
                        >
                          +1
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${currentColors.text.secondary}`}
                        >
                          Mars
                        </span>
                        <span
                          className={`text-sm ${currentColors.text.primary} font-medium`}
                        >
                          0
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "actions" && (
              <div>
                <h4
                  className={`text-lg font-semibold ${currentColors.text.primary} mb-6`}
                >
                  Actions en masse
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div
                    className={`p-6 ${
                      theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                    } rounded-xl`}
                  >
                    <h5
                      className={`font-semibold ${currentColors.text.primary} mb-4`}
                    >
                      Export
                    </h5>
                    <div className="space-y-3">
                      <button
                        className={`w-full p-3 rounded-lg ${currentColors.button.secondary} flex items-center justify-center space-x-2`}
                      >
                        <Download className="w-4 h-4" />
                        <span>Exporter la liste (PDF)</span>
                      </button>
                      <button
                        className={`w-full p-3 rounded-lg ${currentColors.button.secondary} flex items-center justify-center space-x-2`}
                      >
                        <Download className="w-4 h-4" />
                        <span>Exporter la liste (Excel)</span>
                      </button>
                    </div>
                  </div>

                  <div
                    className={`p-6 ${
                      theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                    } rounded-xl`}
                  >
                    <h5
                      className={`font-semibold ${currentColors.text.primary} mb-4`}
                    >
                      Import
                    </h5>
                    <div className="space-y-3">
                      <button
                        className={`w-full p-3 rounded-lg ${currentColors.button.secondary} flex items-center justify-center space-x-2`}
                      >
                        <Upload className="w-4 h-4" />
                        <span>Importer des enfants</span>
                      </button>
                      <p
                        className={`text-xs ${currentColors.text.secondary} text-center`}
                      >
                        Formats acceptés: CSV, Excel
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassAssignmentsPageTwo;
