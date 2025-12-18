import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Baby,
  BookOpen,
  CheckCircle,
  ChevronDown,
  GraduationCap,
  Plus,
  School,
  User,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { FaPeopleRobbery } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { PiLego } from "react-icons/pi";
import { z } from "zod";

const createUserSchema = z.object({
  name: z
    .string()
    .min(4, "Le prénom doit contenir au moins 4 caractères")
    .max(15, "Le prénom ne doit pas dépasser 15 caractères")
    .refine((value) => /^[A-Z]/.test(value), {
      message: "Le prénom doit commencer par une majuscule",
    }),
  category: z
    .string()
    .min(4, "La catégorie doit contenir au moins 4 caractères")
    .max(15, "La catégorie ne doit pas dépasser 15 caractères"),
  capacity: z
    .number()
    .min(7, "La capacité doit être d'au moins 7 élèves")
    .max(20, "La capacité ne doit pas dépasser 20 élèves"),
  teacherId: z.number().min(1, "L'ID de l'enseignant est requis"),
});

const updateUserSchema = z.object({
  name: z
    .string()
    .min(4, "Le prénom doit contenir au moins 4 caractères")
    .max(15, "Le prénom ne doit pas dépasser 15 caractères")
    .refine((value) => /^[A-Z]/.test(value), {
      message: "Le prénom doit commencer par une majuscule",
    })
    .optional(),
  category: z
    .string()
    .min(4, "La catégorie doit contenir au moins 4 caractères")
    .max(15, "La catégorie ne doit pas dépasser 15 caractères")
    .optional(),
  capacity: z
    .number()
    .min(1, "La capacité doit être d'au moins 1 élève")
    .max(20, "La capacité ne doit pas dépasser 20 élèves")
    .optional(),
  teacherId: z.number().min(1, "L'ID de l'enseignant est requis").optional(),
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

const CustomCategorySelect = ({
  value,
  onChange,
  error,
  disabled,
  classRoom,
  type,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = categoryOptions.find(
    (option) => option.value === value
  );

  const previousOption = categoryOptions.find(
    (option) => option.value === classRoom?.category
  );

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <BiSolidCategory className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedOption ? (
              <>
                <selectedOption.icon
                  className={`w-5 h-5 ${selectedOption.color}`}
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {selectedOption.label}
                </span>
              </>
            ) : type === "create" ? (
              <span className="text-black">Sélectionner une catégorie</span>
            ) : (
              <>
                <previousOption.icon
                  className={`w-5 h-5 ${previousOption.color}`}
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {previousOption.label}
                </span>
              </>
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
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute grid grid-cols-2 overflow-x-hidden overflow-y-auto z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden"
          >
            {categoryOptions.map((option) => (
              <motion.div
                key={option.value}
                whileHover={{
                  scale: 1.02,
                }}
                className={`p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 ${option.bgColor}`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <option.icon className={`w-6 h-6 ${option.color}`} />
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-gray-200">
                      {option.label}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Catégorie {option.label.toLowerCase()}
                    </div>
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

const TeacherSelect = ({
  value,
  onChange,
  error,
  disabled,
  theme,
  availableTeachers,
  type,
  classRoom,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedTeacher = availableTeachers.find(
    (teacher) => teacher.id === value
  );

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed " : ""} 
         ${
           type === "create" &&
           availableTeachers.length === 0 &&
           "pointer-events-none opacity-60"
         } `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        {type === "new" && (
          <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {type === "new" ? (
              selectedTeacher ? (
                <>
                  <div className="relative">
                    {selectedTeacher.profile_picture ? (
                      <img
                        src={selectedTeacher.profile_picture}
                        alt={`${selectedTeacher.name} ${selectedTeacher.family_name}`}
                        className="size-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                      />
                    ) : (
                      <div className="rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <User className="size-10 text-gray-500" />
                      </div>
                    )}
                    <div
                      className={`absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white ${
                        selectedTeacher.gender === "H"
                          ? "bg-blue-500"
                          : "bg-pink-500"
                      }`}
                    />{" "}
                  </div>
                  <div>
                    <div className="font-medium text-gray-800 dark:text-gray-200">
                      {selectedTeacher.name} {selectedTeacher.family_name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {selectedTeacher.email}
                    </div>
                  </div>
                </>
              ) : availableTeachers.length > 0 ? (
                <span className="text-black">Sélectionner un enseignant</span>
              ) : (
                <span className="text-black">Aucun enseignant disponible</span>
              )
            ) : (
              <>
                <div className="relative">
                  {classRoom.teacher.profile_picture ? (
                    <img
                      src={classRoom.teacher.profile_picture}
                      alt={`${classRoom.teacher.name} ${classRoom.teacher.family_name}`}
                      className="size-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                    />
                  ) : (
                    <div className="rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <User className="size-10 text-gray-500" />
                    </div>
                  )}
                  <div
                    className={`absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white ${
                      classRoom.teacher.gender === "H"
                        ? "bg-blue-500"
                        : "bg-pink-500"
                    }`}
                  />{" "}
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">
                    {classRoom.teacher.name} {classRoom.teacher.family_name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {classRoom.teacher.email}
                  </div>
                </div>
              </>
            )}
          </div>
          {type === "new" && (
            <ChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && type === "new" && availableTeachers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden max-h-60 overflow-y-auto"
          >
            {availableTeachers &&
              availableTeachers.length > 0 &&
              availableTeachers.map((teacher) => (
                <motion.div
                  key={teacher.id}
                  whileHover={{
                    backgroundColor: theme === "dark" ? "#374151" : "#f9fafb",
                  }}
                  className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  onClick={() => {
                    onChange(teacher.id);
                    setIsOpen(false);
                  }}
                >
                  <div className="flex px-4 items-center space-x-3">
                    <div className="relative">
                      {teacher.profile_picture ? (
                        <img
                          src={teacher.profile_picture}
                          alt={`${teacher.name} ${teacher.family_name}`}
                          className="size-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                        />
                      ) : (
                        <div className="rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                          <User className="size-10 text-gray-500" />
                        </div>
                      )}
                      <div
                        className={`absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white ${
                          teacher.gender === "H" ? "bg-blue-500" : "bg-pink-500"
                        }`}
                      />{" "}
                    </div>
                    <div className="flex flex-col gap-y-2">
                      <div className="font-semibold text-gray-800 dark:text-gray-200">
                        {teacher.name} {teacher.family_name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {teacher.email}
                      </div>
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

const ClassRoomModal = ({ isOpen, onClose, setIsUpdated, type, classRoom }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();

  const [userData, setUserData] = useState({
    name: "",
    category: "",
    capacity: "",
    teacherId: "",
  });
  const [availableTeachers, setAvailableTeachers] = useState(mockTeachers);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // fetch available teachers
  useEffect(() => {
    const getAvailableTeachers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/teachers/available?admin_id=${currentUser.id}`,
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
          setAvailableTeachers(data.availableTeachers || mockTeachers);
        } else {
          console.error("Failed to fetch available teachers:", data.message);
        }
      } catch (error) {
        console.error("Error fetching available teachers:", error);
      }
    };
    getAvailableTeachers();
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

  const validateClassRoom = () => {
    try {
      const cleanedUserData = {
        ...userData,
        name: userData.name.trim() === "" ? undefined : userData.name,
        category: userData.category === "" ? undefined : userData.category,
        capacity:
          userData.capacity === "" ? undefined : Number(userData.capacity),
        teacherId:
          userData.teacherId === "" ? undefined : Number(userData.teacherId),
      };

      if (type === "create") {
        createUserSchema.parse({
          name: userData.name,
          category: userData.category,
          capacity: Number(userData.capacity),
          teacherId: Number(userData.teacherId),
        });
      } else {
        updateUserSchema.parse(cleanedUserData);
      }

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
  const getClassRoomIcon = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption ? categoryOption.icon : null;
  };

  const handleClassRoom = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/classes${
          type === "create" ? `?admin_id=${currentUser.id}` : ""
        }${
          type === "update" ? `/${classRoom.id}?admin_id=${currentUser.id}` : ""
        }`,
        {
          method: type === "create" ? "POST" : "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name:
              type === "create"
                ? userData.name
                : userData.name || classRoom.name,
            category:
              type === "create"
                ? userData.category
                : userData.category || classRoom.category,
            capacity:
              type === "create"
                ? Number(userData.capacity)
                : Number(userData.capacity) || classRoom.capacity,
            teacherId:
              type === "create"
                ? Number(userData.teacherId)
                : Number(userData.teacherId) || classRoom.teacherId,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setIsUpdated(true);
        setTimeout(() => {
          onClose();
          setUserData({ name: "", category: "", capacity: "", teacherId: "" });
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
    if (!validateClassRoom()) return;

    setIsLoading(true);
    try {
      await handleClassRoom();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de la classe" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setErrors({});
    setUserData({ name: "", category: "", capacity: "", teacherId: "" });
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
                        ? "bg-emerald-500 text-white"
                        : "bg-emerald-700 text-gray-800"
                    } shadow-lg`}
                  >
                    {type === "create" ? (
                      <School className="w-8 h-8 text-white" />
                    ) : (
                      classRoom?.category &&
                      (() => {
                        const IconComponent = getClassRoomIcon(
                          classRoom.category
                        );
                        return IconComponent ? (
                          <IconComponent className="w-8 h-8 text-white" />
                        ) : (
                          <School className="w-8 h-8 text-white" />
                        );
                      })()
                    )}
                  </motion.div>
                  <div>
                    <h2
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      <IoIosSettings className="size-8 text-green-700" />
                      {type === "create"
                        ? "Créer une Nouvelle Classe"
                        : "Modifier la Classe"}
                    </h2>
                    <p
                      className={`text-lg ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      {type === "create" ? "Configurez" : "Updater"} votre
                      classe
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
                        Classe {type === "create" ? "créée" : "modifiée"} avec
                        succès
                      </h3>
                      <p className="text-emerald-600 dark:text-emerald-300">
                        Votre classe est maintenant configurée et prête à
                        accueillir les élèves.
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
                  {/* Première rangée */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                    {/* Nom de la classe */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label
                        className={`block text-sm font-bold tracking-wide mb-3 ${
                          theme === "dark" ? "text-gray-200" : "text-gray-700"
                        } flex items-center gap-2`}
                      >
                        <BookOpen className="w-4 h-4" />
                        Nom de la Classe
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          value={userData.name}
                          onChange={(e) =>
                            setUserData((prev) => ({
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
                          placeholder={`${
                            type === "create"
                              ? "Ex: Classe des Petits Explorateurs"
                              : "Ancien nom: " + classRoom.name
                          }`}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.name}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Capacité */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label
                        className={`block text-sm font-bold tracking-wide mb-3 ${
                          theme === "dark" ? "text-gray-200" : "text-gray-700"
                        } flex items-center gap-2`}
                      >
                        <Users className="w-4 h-4" />
                        Capacité d'Accueil
                      </label>
                      <div className="relative">
                        <FaPeopleRobbery className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="number"
                          min={
                            type === "create" ? 7 : classRoom._count.assignments
                          }
                          max="20"
                          value={userData.capacity}
                          onChange={(e) =>
                            setUserData((prev) => ({
                              ...prev,
                              capacity: e.target.value,
                            }))
                          }
                          className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                            errors.capacity
                              ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                              : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                          } ${
                            theme === "dark" ? "text-black" : "text-gray-800"
                          } placeholder-gray-400`}
                          placeholder={`Nombre d'élèves : ${
                            type === "create"
                              ? "(7-20)"
                              : `(${classRoom._count.assignments}-20)`
                          }`}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.capacity && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.capacity}
                        </motion.p>
                      )}
                    </motion.div>
                  </div>

                  {/* Deuxième rangée */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                    {/* Catégorie */}
                    {(!classRoom || classRoom._count.assignments === 0) && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="select-container"
                      >
                        <label
                          className={`block text-sm font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <BiSolidCategory className="w-4 h-4" />
                          Catégorie d'Âge
                        </label>
                        <CustomCategorySelect
                          value={userData.category}
                          onChange={(value) =>
                            setUserData((prev) => ({
                              ...prev,
                              category: value,
                            }))
                          }
                          error={errors.category}
                          disabled={isLoading}
                          classRoom={classRoom}
                          type={type}
                        />
                        {errors.category && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.category}
                          </motion.p>
                        )}
                      </motion.div>
                    )}

                    {/* Enseignant */}
                    {type === "create" && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="select-container"
                      >
                        <label
                          className={`block text-sm font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <User className="w-4 h-4" />
                          Enseignant Responsable
                        </label>
                        {availableTeachers && (
                          <TeacherSelect
                            availableTeachers={availableTeachers}
                            value={userData.teacherId}
                            onChange={(value) =>
                              setUserData((prev) => ({
                                ...prev,
                                teacherId: value,
                              }))
                            }
                            error={errors.teacherId}
                            disabled={isLoading}
                            theme={theme}
                            type={"new"}
                          />
                        )}
                        {errors.teacherId && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.teacherId}
                          </motion.p>
                        )}
                      </motion.div>
                    )}
                  </div>
                  {/* Troisième rangée */}
                  {type === "update" && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                      {/* Ancien Enseignant */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="select-container"
                      >
                        <label
                          className={`block text-sm font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <User className="w-4 h-4" />
                          Ancien Enseignant Responsable
                        </label>
                        {availableTeachers && (
                          <TeacherSelect
                            availableTeachers={availableTeachers}
                            value={userData.teacherId}
                            onChange={(value) =>
                              setUserData((prev) => ({
                                ...prev,
                                teacherId: value,
                              }))
                            }
                            error={errors.teacherId}
                            disabled={isLoading}
                            theme={theme}
                            type="old"
                            classRoom={classRoom}
                          />
                        )}
                        {errors.teacherId && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.teacherId}
                          </motion.p>
                        )}
                      </motion.div>

                      {/* Nouvel Enseignant */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="select-container"
                      >
                        <label
                          className={`block text-sm font-bold tracking-wide mb-3 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          } flex items-center gap-2`}
                        >
                          <Plus className="size-6" />
                          Nouvel Enseignant Responsable
                        </label>
                        {availableTeachers && (
                          <TeacherSelect
                            availableTeachers={availableTeachers}
                            value={userData.teacherId}
                            onChange={(value) =>
                              setUserData((prev) => ({
                                ...prev,
                                teacherId: value,
                              }))
                            }
                            error={errors.teacherId}
                            disabled={isLoading}
                            theme={theme}
                            type="new"
                          />
                        )}
                        {errors.teacherId && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.teacherId}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>
                  )}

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
                          {type === "create"
                            ? "Création en cours..."
                            : "Modification en cours..."}
                        </>
                      ) : (
                        <>
                          <School className="size-7 mr-2" />
                          {type === "create"
                            ? "Créer la Classe"
                            : "Modifier la Classe"}
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ClassRoomModal;
