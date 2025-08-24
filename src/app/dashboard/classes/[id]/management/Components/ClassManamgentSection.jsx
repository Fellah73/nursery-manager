import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { assignmentsColors as colors } from "@/data/staticData";
import {
  ArrowRightLeft,
  Baby,
  BarChart3,
  Building,
  Calendar,
  Check,
  GraduationCap,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { PiLego } from "react-icons/pi";
import ChildrenAssignmentsSection from "./childrenAssignmentsSection";
import Schedule from "./ClassroomSchedule";
import { motion } from "framer-motion";

const ManagementSection = ({ classId }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();
  const [classRoomInfo, setClassRoomInfo] = useState(null);
  const [activeTab, setActiveTab] = useState("assignments");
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

  if (!classRoomInfo) {
    return <div>Loading...</div>;
  }

  const CategoryIcon = getCategoryIcon(classRoomInfo.category);

  const tabs = [
    {
      id: "assignments",
      label: "Assignations",
      icon: ArrowRightLeft,
      description: "Gestion des enfants assignés",
    },
    {
      id: "schedule",
      label: "Schedule",
      icon: Calendar,
      description: "Planning et horaires",
    },
  ];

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
            <div
              className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg mb-8`}
            >
              <div className="p-2">
                <div className={`flex ${currentColors.bg}  rounded-xl`}>
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-x-3 space-x-2 p-5 rounded-xl font-medium text-sm tracking-wider transition-all duration-300 ${
                        activeTab === tab.id
                          ? `${currentColors.button.primary} shadow-lg transform scale-[1.08]`
                          : `${currentColors.text.secondary} hover:${currentColors.text.primary} hover:bg-white/50 dark:hover:bg-gray-600`
                      }`}
                    >
                      <tab.icon className="size-7" />
                      <span className="hidden sm:inline text-base">
                        {tab.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards - Style de votre dashboard */}
        {activeTab === "assignments" && (
          <>
            <motion.div
              initial={{ opacity: 0, x: -200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 2 , ease: "easeInOut" }}
              className="mb-8"
            >
              {/* Stats Cards */}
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
                    value:
                      classRoomInfo.capacity - classRoomInfo._count.assignments,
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
                      (classRoomInfo._count.assignments /
                        classRoomInfo.capacity) *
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
              {/* Class Details Card */}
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
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            classRoomInfo.teacher.gender === "H"
                              ? "bg-blue-400"
                              : "bg-pink-300"
                          } ring-2 ring-white shadow-lg`}
                        >
                          <GraduationCap className={`w-6 h-6 text-white`} />
                        </div>
                      )}
                      <div
                        className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
                          classRoomInfo.teacher.gender === "H"
                            ? "bg-blue-500"
                            : "bg-pink-500"
                        }`}
                      />
                    </div>
                    <div>
                      <p
                        className={`text-base tracking-wider ${currentColors.text.secondary}`}
                      >
                        Eduacteur assigné
                      </p>
                      <p
                        className={`font-semibold ${currentColors.text.primary}`}
                      >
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
                      {classRoomInfo._count.assignments}/
                      {classRoomInfo.capacity} enfants
                    </p>
                  </div>
                </div>
              </div>
              {/* Children Assignments Section */}
              <ChildrenAssignmentsSection
                classRoomInfo={classRoomInfo}
                currentColors={currentColors}
                theme={theme}
                setIsUpdated={setIsUpdated}
              />
            </motion.div>
          </>
        )}

        {activeTab === "schedule" && (
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 2  , ease: "easeInOut"}}
            className="mb-8"
          >
          <Schedule
            classRoomInfo={classRoomInfo}
            currentColors={currentColors}
            theme={theme}
          />
        </motion.div>
        )}
      </div>
    </div>
  );
};

export default ManagementSection;
