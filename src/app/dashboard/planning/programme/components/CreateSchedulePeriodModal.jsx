import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Baby,
  Calendar,
  CalendarCheck2,
  CalendarSync,
  CheckCircle,
  ChevronDown,
  Frown,
  GraduationCap,
  School,
  Timer,
  User,
  X
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";
import { FaHourglassEnd, FaHourglassStart } from "react-icons/fa";
import { FaPeopleGroup, FaPeopleRobbery } from "react-icons/fa6";
import { PiLego } from "react-icons/pi";
import { z } from "zod";
import UpdateScheduleModal from "./UpdateScheduleModal";

// Helper function to convert date from dd/mm/yyyy to yyyy-mm-dd format
const convertDateFormat = (dateString) => {
  if (!dateString) return dateString;

  // Check if the date is already in yyyy-mm-dd format
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }

  // Check if the date is in dd/mm/yyyy format
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
    const [day, month, year] = dateString.split("/");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return dateString; // Return original if format is not recognized
};

const createProgrammedScheduleSchema = z.object({
  startDate: z
    .string()
    .min(1, "La date de début est requise")
    .refine(
      (value) => {
        const date = new Date(value);
        const today = new Date();
        const minDate = new Date(today);
        minDate.setDate(today.getDate() + 15);
        today.setHours(0, 0, 0, 0);
        minDate.setHours(0, 0, 0, 0);
        return !isNaN(date.getTime()) && date >= minDate;
      },
      {
        message:
          "La date de début doit être une date valide et au moins 15 jours dans le futur",
      }
    ),
  endDate: z
    .string()
    .min(1, "La date de fin est requise")
    .refine(
      (value) => {
        const date = new Date(value);
        return !isNaN(date.getTime());
      },
      {
        message: "La date de fin doit être une date valide",
      }
    )
    .refine(
      (value) => {
        const date = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
      },
      {
        message: "La date de fin ne peut pas être dans le passé",
      }
    ),
  name: z
    .string()
    .min(5, "minimum 5 caractères")
    .max(100, "Le nom du programme ne peut pas dépasser 100 caractères"),

  classroomId: z.number().min(1, "Une classe doit être sélectionnée"),
});

const mockTeachers = [
  {
    id: "1",
    name: "Marie",
    family_name: "Dupont",
    email: "marie.dupont@education.fr",
    image: "https://images.unsplash.com/photo-1494790108755-2616c78d4de7?w=100",
  },
  {
    id: "2",
    name: "Jean",
    family_name: "Martin",
    email: "jean.martin@education.fr",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
  },
  {
    id: "3",
    name: "Sophie",
    family_name: "Bernard",
    email: "sophie.bernard@education.fr",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
  },
  {
    id: "4",
    name: "Pierre",
    family_name: "Dubois",
    email: "pierre.dubois@education.fr",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
  },
];

const categoryOptions = [
  {
    value: "BEBE",
    label: "Bébé",
    icon: Baby,
    color: "text-pink-500",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
  },
  {
    value: "PETIT",
    label: "Petit",
    icon: PiLego,
    color: "text-blue-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    value: "MOYEN",
    label: "Moyen",
    icon: CgBoy,
    color: "text-green-500",
    bgColor: "bg-green-100 dark:bg-green-900/30",
  },
  {
    value: "GRAND",
    label: "Grand",
    icon: GraduationCap,
    color: "text-purple-500",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
];

const ClassRoomSelect = ({
  value,
  onChange,
  error,
  disabled,
  theme,
  availableClassRooms,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClassRoom = availableClassRooms.find(
    (room) => room.id === value
  );

  const getClassRoomIcon = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption ? categoryOption.icon : null;
  };

  const getClassRoomBgColor = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption
      ? categoryOption.bgColor
      : "bg-gray-200 dark:bg-gray-700";
  };

  const getClassRoomTextColor = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption
      ? categoryOption.color
      : "text-gray-500 dark:text-gray-400";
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

  const getInCareTextColor = (childInCare) => {
    if (childInCare === 0) return "text-gray-500";
    if (childInCare > 0 && childInCare < 5) {
      return "text-yellow-500";
    } else if (childInCare >= 5 && childInCare < 10) {
      return "text-green-500";
    } else {
      return "text-blue-500";
    }
  };

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-3 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed " : ""} 
         ${
           availableClassRooms.length === 0 && "pointer-events-none opacity-60"
         } `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        {!selectedClassRoom && (
          <School className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedClassRoom ? (
              <>
                <div className="relative flex-shrink-0 items-center justify-center">
                  {getClassRoomIcon(selectedClassRoom.category) ? (
                    <div
                      className={`${getClassRoomBgColor(
                        selectedClassRoom.category
                      )} rounded-lg flex items-center justify-center p-2`}
                    >
                      {React.createElement(
                        getClassRoomIcon(selectedClassRoom.category),
                        {
                          className: `size-10 ${getClassRoomTextColor(
                            selectedClassRoom.category
                          )}`,
                        }
                      )}
                    </div>
                  ) : (
                    " "
                  )}
                </div>{" "}
                <div className="ml-4 items-center justify-center flex flex-col gap-y-2">
                  {/* name, age range */}
                  <div className="flex flex-row justify-center gap-x-5 items-center">
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {selectedClassRoom.name}{" "}
                    </span>
                    <span className="text-sm text-gray-700 dark:text-gray-400">
                      {selectedClassRoom.ageMin} - {selectedClassRoom.ageMax}{" "}
                      ans
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${getClassRoomBgColor(
                        selectedClassRoom.category
                      )}`}
                    >
                      {selectedClassRoom.category}
                    </span>
                  </div>
                  <div className="flex flex-row gap-x-3 items-center">
                    {getInCareIcon(selectedClassRoom._count.assignments) && (
                      <div
                        className={`rounded-lg flex items-center justify-center p-2`}
                      >
                        {React.createElement(
                          getInCareIcon(selectedClassRoom._count.assignments),
                          {
                            className: `size-5 ${getInCareTextColor(
                              selectedClassRoom._count.assignments
                            )}`,
                          }
                        )}
                      </div>
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-400">
                      {selectedClassRoom._count.assignments} Enfants
                    </span>
                  </div>
                </div>
              </>
            ) : availableClassRooms.length > 0 ? (
              <span className="text-black">Sélectionner une classe</span>
            ) : (
              <span className="text-black">Aucune classe disponible</span>
            )}
          </div>

          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && availableClassRooms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden max-h-60 overflow-y-auto"
          >
            {availableClassRooms &&
              availableClassRooms.length > 0 &&
              availableClassRooms.map((classRoom) => (
                <motion.div
                  key={classRoom.id}
                  whileHover={{
                    backgroundColor: theme === "dark" ? "#374151" : "#f9fafb",
                  }}
                  className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  onClick={() => {
                    onChange(classRoom.id);
                    setIsOpen(false);
                  }}
                >
                  <div className="flex items-center space-x-3 gap-x-5 px-4">
                    <div className="relative items-center justify-between flex">
                      {getClassRoomIcon(classRoom.category) ? (
                        <>
                          <div className="relative flex-shrink-0 items-center justify-center">
                            {getClassRoomIcon(classRoom.category) ? (
                              <div
                                className={`${getClassRoomBgColor(
                                  classRoom.category
                                )} rounded-lg flex items-center justify-center p-2`}
                              >
                                {React.createElement(
                                  getClassRoomIcon(classRoom.category),
                                  {
                                    className: `size-10 ${getClassRoomTextColor(
                                      classRoom.category
                                    )}`,
                                  }
                                )}
                              </div>
                            ) : (
                              " "
                            )}
                          </div>{" "}
                          <div className="ml-4 items-center justify-center flex flex-col gap-y-2">
                            {/* name, age range */}
                            <div className="flex flex-row justify-center gap-x-5 items-center">
                              <span className="font-medium text-gray-800 dark:text-gray-200">
                                {classRoom.name}{" "}
                              </span>
                              <span
                                className={`text-xs font-medium px-2 py-1 rounded-full ${getClassRoomBgColor(
                                  classRoom.category
                                )}`}
                              >
                                {classRoom.category}
                              </span>
                            </div>
                            <div className="flex flex-row gap-x-3 items-center">
                              {getInCareIcon(classRoom._count.assignments) && (
                                <div
                                  className={`rounded-lg flex items-center justify-center p-2`}
                                >
                                  {React.createElement(
                                    getInCareIcon(classRoom._count.assignments),
                                    {
                                      className: `size-5 ${getInCareTextColor(
                                        classRoom._count.assignments
                                      )}`,
                                    }
                                  )}
                                </div>
                              )}
                              <span className="text-sm text-gray-700 dark:text-gray-400">
                                {classRoom._count.assignments} Enfants
                              </span>
                            </div>
                          </div>
                        </>
                      ) : (
                        " "
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CreateScheduleModal = ({
  isOpen,
  onClose,
  setIsUpdated,
  currentColors,
}) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();

  const [scheduleData, setScheduleData] = useState({
    endDate: "",
    classroomId: "",
  });
  const [availableClassRooms, setAvailableClassRooms] = useState(mockTeachers);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [createdScheduleId, setCreatedScheduleId] = useState(null);
  const [showCreateSlotsModal, setShowCreateSlotsModal] = useState(false);

  // fetch available classrooms
  useEffect(() => {
    const getAvailableClassRooms = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/classes?admin_id=${currentUser.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        if (data.success) {
          setAvailableClassRooms(data.classrooms || mockTeachers);
        } else {
          console.error("Failed to fetch available classrooms:", data.message);
        }
      } catch (error) {
        console.error("Error fetching available classrooms:", error);
      }
    };
    getAvailableClassRooms();
  }, [currentUser]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".select-container")) {
        // Fermer tous les selects ouverts
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateSchedule = () => {
    try {
      createProgrammedScheduleSchema.parse(scheduleData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = {};
        error.errors.forEach((err) => {
          const field = err.path[0];
          if (!formattedErrors[field]) {
            formattedErrors[field] = err.message;
          }
        });
        setErrors(formattedErrors);
      } else {
        console.error("Validation error:", error);
        setErrors({
          submit: "Une erreur inattendue s'est produite lors de la validation",
        });
      }
      return false;
    }
  };

  const handleSchedule = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/schedules/classroom/${scheduleData.classroomId}/period?type=programmed`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: scheduleData.name,
            adminId: currentUser.id,
            startDate: convertDateFormat(scheduleData.startDate),
            endDate: convertDateFormat(scheduleData.endDate),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setCreatedScheduleId(data.schedulePeriod.id);
        setTimeout(() => {
          setShowCreateSlotsModal(true);
        }, 2000);
      } else {
        setErrors({
          submit: data.message || "Erreur lors de la création de la classe",
        });
      }
    } catch (error) {
      console.error("Error creating classroom:", error);
      setErrors({ submit: "Erreur lors de la création de la classe" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateSchedule()) return;

    setIsLoading(true);
    try {
      await handleSchedule();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de la classe" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setErrors({});
    onClose();
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        duration: 0.5,
        bounce: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 50,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`relative w-full max-w-4xl max-h-[95vh] overflow-y-auto rounded-3xl shadow-2xl ${
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
                  : "bg-gradient-to-br from-pink-100 via-pink-50 to-white"
              } border ${
                theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header avec gradient animé */}
              <div
                className={`relative p-6 border-b ${
                  theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
                } overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`p-4 rounded-2xl ${
                        theme === "dark"
                          ? "bg-yellow-500 text-white"
                          : "bg-yellow-600 text-gray-800"
                      } shadow-lg`}
                    >
                      <Timer className="w-8 h-8 text-white" />
                    </motion.div>
                    <div>
                      <h2
                        className={`text-2xl font-bold ${
                          theme === "dark" ? "text-white" : "text-gray-900"
                        } flex items-center gap-2`}
                      >
                        Programmé un nouvel emploi du temps
                      </h2>
                      <p
                        className={`text-lg ${
                          theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        Configurez votre emploi
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleClose}
                    disabled={isLoading}
                    className={`p-3 rounded-2xl transition-all duration-200 ${
                      theme === "dark"
                        ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                    } disabled:opacity-50`}
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Message de succès animé */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, scale: 0.8 }}
                    animate={{ opacity: 1, height: "auto", scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.8 }}
                    className="mx-6 mt-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-300 dark:border-emerald-600"
                  >
                    <div className="flex items-center space-x-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
                      >
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                          Emplois du temps créés avec succès ! 🎉
                        </h3>
                        <p className="text-emerald-600 dark:text-emerald-300">
                          Votre emploi du temps est maintenant configuré et prêt
                          à accueillir les élèves.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Formulaire */}
              <form onSubmit={handleSubmit} className="p-6 space-y-8">
                {!success && (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                      {/* Nom du Programme */}
                      <div>
                        <label
                          className={`block text-base font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <CalendarSync className="size-6" />
                          Nom du Programme
                        </label>
                        <div className="relative">
                          <CalendarCheck2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <motion.input
                            whileFocus={{ scale: 1.02 }}
                            type="text"
                            value={scheduleData.name}
                            onChange={(e) =>
                              setScheduleData((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                              errors.name
                                ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                                : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                            } ${
                              theme === "dark" ? "text-black" : "text-gray-800"
                            } placeholder-gray-400`}
                            disabled={isLoading}
                            placeholder="Ex: Programme Ramadan 2026"
                          />
                        </div>
                        {errors.name && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.name}
                          </motion.p>
                        )}
                      </div>

                      {/* Classroom Selector */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="select-container"
                      >
                        <label
                          className={`block text-base font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <School className="size-6" />
                          Classe à Assigner
                        </label>
                        {availableClassRooms && (
                          <ClassRoomSelect
                            availableClassRooms={availableClassRooms}
                            value={scheduleData.classroomId}
                            onChange={(value) =>
                              setScheduleData((prev) => ({
                                ...prev,
                                classroomId: value,
                              }))
                            }
                            error={errors.classroomId}
                            disabled={isLoading}
                            theme={theme}
                          />
                        )}
                        {errors.classroomId && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.classroomId}
                          </motion.p>
                        )}
                      </motion.div>

                      {/* Date de Début */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <label
                          className={`block text-base font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <FaHourglassStart className="size-6 mr-4" />
                          Date de Début
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <motion.input
                            whileFocus={{ scale: 1.02 }}
                            type="date"
                            value={scheduleData.startDate}
                            onChange={(e) =>
                              setScheduleData((prev) => ({
                                ...prev,
                                startDate: e.target.value,
                              }))
                            }
                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                              errors.startDate
                                ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                                : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                            } ${
                              theme === "dark" ? "text-black" : "text-gray-800"
                            } placeholder-gray-400`}
                            disabled={isLoading}
                          />
                        </div>
                        {errors.startDate && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.startDate}
                          </motion.p>
                        )}
                      </motion.div>

                      {/* Date de Fin */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <label
                          className={`block text-base font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <FaHourglassEnd className="size-6 mr-4" />
                          Date de Fin
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <motion.input
                            whileFocus={{ scale: 1.02 }}
                            type="date"
                            value={scheduleData.endDate}
                            onChange={(e) =>
                              setScheduleData((prev) => ({
                                ...prev,
                                endDate: e.target.value,
                              }))
                            }
                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                              errors.endDate
                                ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                                : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                            } ${
                              theme === "dark" ? "text-black" : "text-gray-800"
                            } placeholder-gray-400`}
                            disabled={isLoading}
                          />
                        </div>
                        {errors.endDate && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.endDate}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>

                    {/* Erreur de soumission */}
                    {errors.submit && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 rounded-2xl bg-red-100 dark:bg-red-900/30 border-2 border-red-300 dark:border-red-600"
                      >
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-6 h-6 text-red-600" />
                          <p className="font-medium text-red-700 dark:text-red-400">
                            {errors.submit}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Boutons d'action */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleClose}
                        disabled={isLoading}
                        className={`px-8 py-4 text-base tracking-wider rounded-2xl font-semibold transition-all duration-200 ${
                          theme === "dark"
                            ? "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300"
                        } disabled:opacity-50 flex items-center gap-2`}
                      >
                        <X className="size-7 mr-2" />
                        Annuler
                      </motion.button>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={isLoading}
                        className="px-8 py-4  rounded-2xl font-semibold text-base tracking-wider transition-all duration-200 bg-emerald-600 text-white shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            >
                              <School className="size-7 mr-2" />
                            </motion.div>
                            Création...
                          </>
                        ) : (
                          <>
                            <Calendar className="size-7 mr-2" />
                            Créer l'Emploi du Temps
                          </>
                        )}
                      </motion.button>
                    </motion.div>
                  </>
                )}
              </form>
            </motion.div>
          </motion.div>
          {/* Modal de création de créneaux */}
          {showCreateSlotsModal && (
            <UpdateScheduleModal
              isOpen={showCreateSlotsModal}
              onClose={() => {
                setShowCreateSlotsModal(false);
                handleClose();
              }}
              currentColors={currentColors}
              classroom={availableClassRooms.find(
                (room) => room.id === scheduleData.classroomId
              )}
              schedule={{
                id: createdScheduleId,
              }}
              setIsUpdated={setIsUpdated}
              type="create"
            />
          )}
        </>
      )}
    </AnimatePresence>
  );
};
export default CreateScheduleModal;
