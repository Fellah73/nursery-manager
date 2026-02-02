import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Baby,
  Calendar,
  CheckCircle,
  ChevronDown,
  Plus,
  TextCursor,
  Timer,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { CgBoy, CgDetailsMore, CgGirl, CgPin } from "react-icons/cg";
import { CiMapPin, CiText } from "react-icons/ci";
import { MdReadMore } from "react-icons/md";
import { z } from "zod";
import {
  eventsSectionColors,
  eventTypeOptions,
  modalVariants,
} from "./staticData";

const createEventSchema = z.object({
  title: z
    .string()
    .min(1, "Le titre doit contenir au moins 1 caractère")
    .max(100, "Le titre ne doit pas dépasser 100 caractères"),
  description: z
    .string()
    .min(4, "La description doit contenir au moins 4 caractères")
    .max(200, "La description ne doit pas dépasser 200 caractères"),
  eventType: z.enum(
    ["BIRTHDAY", "FIELD_TRIP", "CELEBRATION", "PERFORMANCE", "OTHER"],
    {
      errorMap: () => ({
        message: "Le type d'événement doit être sélectionné",
      }),
    }
  ),
  eventDate: z
    .string()
    .min(1, "La date de l'événement est requise")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "La date doit être au format YYYY-MM-DD"),
  location: z.string().min(10, "Le lieu de l'événement est requis"),
  childId: z.optional(z.string().min(1, "L'enfant doit être sélectionné")),
});

const CustomTypeEventSelect = ({ value, onChange, error, disabled, event }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = eventTypeOptions.find(
    (option) => option.value === value
  );

  const previousOption = eventTypeOptions.find(
    (option) => option.value === event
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
            ) : (
              <>
                <previousOption.icon
                  className={`w-5 h-5 ${previousOption.color}`}
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {previousOption.label || "Sélectionner un type"}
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
            {eventTypeOptions.slice(0, 4).map((option) => (
              <motion.div
                key={option.value}
                whileHover={{
                  scale: 1.02,
                }}
                className={`p-4 cursor-pointer border-b ${
                  eventsSectionColors.light.eventType[option.value]
                } last:border-b-0`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <option.icon className={`w-6 h-6`} />
                  <div>
                    <div className="font-semibold">{option.label}</div>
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

const ChildSelect = ({
  value,
  onChange,
  error,
  disabled,
  availableChildren,
  currentColors,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedChild = availableChildren.find((child) => child.id === value);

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
          `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        {!selectedChild && (
          <Baby className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedChild ? (
              <>
                <div className="relative">
                  {selectedChild.profile_picture ? (
                    <img
                      src={selectedChild.profile_picture}
                      alt={`${selectedChild.full_name}`}
                      className="size-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                    />
                  ) : (
                    <div
                      className={`size-10 rounded-full flex items-center justify-center ${
                        selectedChild.gender === "H"
                          ? "bg-blue-400"
                          : "bg-pink-400"
                      } ring-2 ring-white shadow-lg`}
                    >
                      {selectedChild.gender === "H" ? (
                        <CgBoy className={`size-6 text-white`} />
                      ) : (
                        <CgGirl className={`size-6 text-white`} />
                      )}
                    </div>
                  )}
                  <div
                    className={`absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white ${
                      selectedChild.gender === "H"
                        ? "bg-blue-500"
                        : "bg-pink-500"
                    }`}
                  />{" "}
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedChild.full_name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedChild.category &&
                      selectedChild.category.toLowerCase()}
                  </div>
                </div>
              </>
            ) : availableChildren.length > 0 ? (
              <span className="text-black">Sélectionner un enfant</span>
            ) : (
              <span className="text-black">Aucun enfant disponible</span>
            )}
          </div>

          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </motion.div>

      {/* Dropdown des enfants disponibles */}
      <AnimatePresence>
        {isOpen && availableChildren.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`z-50 w-full rounded-2xl shadow-2xl border ${currentColors.border} ${currentColors.card} overflow-hidden max-h-60 overflow-y-auto`}
          >
            {availableChildren &&
              availableChildren.length > 0 &&
              availableChildren.map((birthday) => {
                const daysLeft = Math.ceil(
                  (new Date(birthday.birth_date).setFullYear(
                    new Date().getFullYear()
                  ) -
                    new Date()) /
                    (1000 * 60 * 60 * 24)
                );

                return (
                  <motion.div
                    key={birthday.id}
                    onClick={() => {
                      onChange(birthday.id);
                      setIsOpen(false);
                    }}
                    className={`p-4 cursor-pointer border-b ${currentColors.border} last:border-b-0 ${currentColors.card}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative hidden lg:block">
                        {birthday.profile_picture ? (
                          <img
                            src={birthday.profile_picture}
                            alt={`${birthday.full_name}`}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                          />
                        ) : (
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              birthday.gender === "H"
                                ? "bg-blue-400"
                                : "bg-pink-400"
                            } ring-2 ring-white shadow-lg`}
                          >
                            {birthday.gender === "H" ? (
                              <CgBoy className={`w-6 h-6 text-white`} />
                            ) : (
                              <CgGirl className={`w-6 h-6 text-white`} />
                            )}
                          </div>
                        )}
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                            birthday.gender === "H"
                              ? "bg-blue-400"
                              : "bg-pink-500"
                          }`}
                        />
                      </div>
                      <div>
                        <p
                          className={`font-semibold text-md ${currentColors.text.primary}`}
                        >
                          {birthday.full_name}
                        </p>
                        <p
                          className={`font-thin text-base ${currentColors.text.secondary}`}
                        >
                          {daysLeft < 0 ? "il y'a" : "dans"}{" "}
                          {Math.abs(daysLeft)} jours
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CreateEventModal = ({ isOpen, onClose, setIsUpdated }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();
  const currentColors = eventsSectionColors[theme];

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    eventType: "OTHER",
    eventDate: "",
    location: "",
    childId: "",
  });
  const [children, setChildren] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // fetch available children
  useEffect(() => {
    const getAvailableChildren = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/events/upcoming-birthdays?admin_id=${currentUser.id}&limit=100&range=6`,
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
          setChildren(data.birthdays || []);
        } else {
          console.error("Failed to fetch available children:", data.message);
        }
      } catch (error) {
        console.error("Error fetching available children:", error);
      }
    };
    getAvailableChildren();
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

  const validateEvent = () => {
    try {
      const cleanedEventData = {
        ...eventData,
        title: eventData.title.trim() === "" ? undefined : eventData.title,
        description:
          eventData.description.trim() === ""
            ? undefined
            : eventData.description,
        eventType: eventData.eventType === "" ? undefined : eventData.eventType,
        eventDate: eventData.eventDate === "" ? undefined : eventData.eventDate,
        location: eventData.location === "" ? undefined : eventData.location,
      };

      // remove childId property if eventType is not BIRTHDAY
      if (eventData.eventType !== "BIRTHDAY") {
        delete cleanedEventData.childId;
      } else {
        cleanedEventData.childId =
          eventData.childId === "" ? undefined : eventData.childId;
      }

      createEventSchema.parse({
        ...cleanedEventData,
      });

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

  const handleEvent = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/events?admin_id=${currentUser.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...eventData,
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
          setEventData({
            title: "",
            description: "",
            eventType: "",
            eventDate: "",
            location: "",
            childId: "",
          });
        }, 2000);
      } else {
        setErrors({
          submit: data.message || "Erreur lors de la création de l'événement",
        });
      }
    } catch (error) {
      console.error("Error creating event:", error);
      setErrors({ submit: "Erreur lors de la création de l'événement" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("start submission");
    if (!validateEvent()) return;
    console.log("validation passed");

    setIsLoading(true);
    try {
      await handleEvent();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de l'événement" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setErrors({});
    setEventData({
      title: "",
      description: "",
      eventType: "",
      eventDate: "",
      location: "",
      childId: "",
    });
    onClose();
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
            {/* Header */}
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
                    <Calendar className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h2
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      <Plus className="size-8 text-green-700" />
                      Créer un Événement
                    </h2>
                    <p
                      className={`text-lg ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      créez votre événement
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
                        Événement créé avec succès
                      </h3>
                      <p className="text-emerald-600 dark:text-emerald-300">
                        Votre événement est maintenant configuré et prêt à
                        accueillir les participants.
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
                  {/* Title & Description */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                    {/* Titre de l'événement */}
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
                        <CiText className="w-4 h-4" />
                        Titre de l'Événement
                      </label>
                      <div className="relative">
                        <TextCursor className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          value={eventData.title}
                          onChange={(e) =>
                            setEventData((prev) => ({
                              ...prev,
                              title: e.target.value,
                            }))
                          }
                          className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                            errors.title
                              ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                              : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                          } ${
                            theme === "dark" ? "text-black" : "text-gray-800"
                          } placeholder-gray-400`}
                          placeholder={`Excursion , Anniversaire ...`}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.title && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.title}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Description */}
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
                        <CgDetailsMore className="w-4 h-4" />
                        Description de l'Événement
                      </label>
                      <div className="relative">
                        <MdReadMore className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          type="text"
                          whileFocus={{ scale: 1.02 }}
                          value={eventData.description}
                          onChange={(e) =>
                            setEventData((prev) => ({
                              ...prev,
                              description: e.target.value,
                            }))
                          }
                          className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                            errors.description
                              ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                              : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                          } ${
                            theme === "dark" ? "text-black" : "text-gray-800"
                          } placeholder-gray-400`}
                          placeholder={`Excursion au parc d'attractions qui inclut ...`}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.description && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.description}
                        </motion.p>
                      )}
                    </motion.div>
                  </div>

                  {/* Location & EventType */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                    {/* Location */}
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
                        <CiMapPin className="size-5" />
                        Lieu de l'Événement
                      </label>
                      <div className="relative">
                        <CgPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          value={eventData.location}
                          onChange={(e) =>
                            setEventData((prev) => ({
                              ...prev,
                              location: e.target.value,
                            }))
                          }
                          className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                            errors.location
                              ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                              : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                          } ${
                            theme === "dark" ? "text-black" : "text-gray-800"
                          } placeholder-gray-400`}
                          placeholder={`Usine de fromage , Parc d'attractions...`}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.location && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.location}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Event Type */}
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
                        Type d'Événement
                      </label>
                      <CustomTypeEventSelect
                        value={eventData.eventType}
                        onChange={(value) =>
                          setEventData((prev) => ({
                            ...prev,
                            eventType: value,
                          }))
                        }
                        error={errors.eventType}
                        disabled={isLoading}
                        event={eventData.eventType || "OTHER"}
                      />
                      {errors.eventType && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.eventType}
                        </motion.p>
                      )}
                    </motion.div>
                  </div>

                  {/* Event Date & Child (if eventType is BIRTHDAY) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
                    {/* Event Date */}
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
                        <Timer className="w-4 h-4" />
                        Date de l'Événement
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="date"
                          value={eventData.eventDate}
                          onChange={(e) =>
                            setEventData((prev) => ({
                              ...prev,
                              eventDate: e.target.value,
                            }))
                          }
                          className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                            errors.eventDate
                              ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                              : "border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/50 focus:border-emerald-400 dark:focus:border-emerald-500"
                          } ${
                            theme === "dark" ? "text-black" : "text-gray-800"
                          } placeholder-gray-400`}
                          placeholder={`
                          Anniversaire , Sortie , Célébration...
                          `}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.eventData && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-2 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.eventData}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Children with soonest birthdays */}
                    {eventData.eventType === "BIRTHDAY" && (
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
                          <Baby className="size-6" />
                          Anniversaire de quel enfant ?
                        </label>
                        {children && (
                          <ChildSelect
                            availableChildren={children}
                            value={eventData.childId}
                            onChange={(value) =>
                              setEventData((prev) => ({
                                ...prev,
                                childId: value,
                              }))
                            }
                            error={errors.childId}
                            disabled={isLoading}
                            currentColors={currentColors}
                          />
                        )}
                        {errors.childId && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-sm mt-2 flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                            {errors.childId}
                          </motion.p>
                        )}
                      </motion.div>
                    )}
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
                    {/* Cancel Button */}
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

                    {/* Submit Button */}
                    <motion.button
                      onClick={() => console.log("clicked")}
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={false}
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
                            <Calendar className="size-7 mr-2" />
                          </motion.div>
                          Création d'event en cours
                        </>
                      ) : (
                        <>
                          <Calendar className="size-7 mr-2" />
                          Créer l'Événement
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

export default CreateEventModal;
