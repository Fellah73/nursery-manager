import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  Baby,
  Calendar,
  Camera,
  CheckCircle,
  Heart,
  MapPin,
  Mars,
  Phone,
  Shield,
  Stethoscope,
  User,
  UserPlus,
  UserRound,
  Users,
  Venus,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGenderless } from "react-icons/fa";

import { z } from "zod";
import AllergySelector from "./allergiesSelector";
import ListInput from "./listeInput";

const createChildSchema = z.object({
  full_name: z
    .string()
    .min(4, "Le nom doit contenir au moins 4 caractères")
    .max(15, "Le nom ne doit pas dépasser 15 caractères")
    .refine((value) => /^[A-Z]/.test(value), {
      message: "Le nom doit commencer par une majuscule",
    }),
  birth_date: z
    .string()
    .min(1, "La date de naissance est requise")
    .refine(
      (value) => {
        const birthDate = new Date(value);
        const today = new Date();
        const threeYearsAgo = new Date(
          today.getFullYear() - 3,
          today.getMonth(),
          today.getDate()
        );
        return birthDate <= threeYearsAgo;
      },
      {
        message: "L'enfant doit être âgé d'au moins 3 ans",
      }
    ),
  gender: z.string().min(1, "Veuillez sélectionner un genre"),
  address: z
    .string()
    .min(1, "L'adresse est requise")
    .max(100, "L'adresse ne doit pas dépasser 100 caractères"),
  city: z
    .string()
    .min(1, "La ville est requise")
    .max(50, "La ville ne doit pas dépasser 50 caractères"),
  emergency_contact: z.string().min(1, "Le contact d'urgence est requis"),
  emergency_phone: z
    .string()
    .min(10, "Le numéro de téléphone d'urgence doit contenir 10 chiffres")
    .refine((value) => /^(05|06|07)[0-9]{8}$/.test(value), {
      message:
        "Le numéro de téléphone d'urgence doit commencer par 05, 06 ou 07 et contenir 10 chiffres",
    }),
  secondary_emergency_contact: z.string().optional(),
  secondary_emergency_phone: z
    .string()
    .optional()
    .refine((value) => value === "" || /^(05|06|07)[0-9]{8}$/.test(value), {
      message:
        "Le numéro de téléphone d'urgence secondaire doit commencer par 05, 06 ou 07 et contenir 10 chiffres",
    }),
  class_group: z
    .string()
    .min(1, "Le groupe/classe est requis")
    .max(50, "Le groupe/classe ne doit pas dépasser 50 caractères"),
  blood_type: z.string().min(1, "Le groupe sanguin est requis"),
  informations: z.array(z.string()).optional(),
  allergies: z
    .array(
      z.object({
        category: z.string().min(1, "La catégorie d'allergie est requise"),
        name: z.string().min(1, "Le nom de l'allergie est requis"),
      })
    )
    .optional(),
  besoins: z.array(z.string()).optional(),
  vaccination_status: z.string().min(1, "Le statut de vaccination est requis"),
  notes: z.array(z.string()).optional(),
});

const CreateChildModal = ({ isOpen, onClose, setIsUpdated }) => {
  const { theme } = useTheme();
  const fileInputRef = useRef(null);

  const [childData, setchildData] = useState({
    full_name: "",
    birth_date: "",
    gender: "",
    address: "",
    city: "",
    emergency_contact: "",
    emergency_phone: "",
    secondary_emergency_contact: "",
    secondary_emergency_phone: "",
    class_group: "",
    blood_type: "",
    informations: [],
    allergies: [],
    besoins: [],
    vaccination_status: "",
    notes: [],
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useUser();
  const { edgestore } = useEdgeStore();

  const colors = {
    light: {
      bg: "bg-black/50",
      modal: "bg-pink-100 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
        error: "text-red-600",
        success: "text-emerald-600",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
        secondary:
          "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
        create:
          "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
      },
      input:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
      inputSuccess:
        "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500",
      select:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      selectError: "border-red-400 focus:border-red-500 focus:ring-red-500",
      uploadArea: "border-gray-300 bg-gray-50 hover:bg-gray-100",
      radioGroup: "bg-white/50 border-gray-300",
      radioOption: "bg-white border-gray-300 hover:bg-gray-50",
      radioSelected: "bg-emerald-500 border-emerald-500 text-white",
    },
    dark: {
      bg: "bg-black/70",
      modal: "bg-gray-900/95 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
        error: "text-red-400",
        success: "text-emerald-400",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        secondary:
          "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
        create:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      inputError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
      inputSuccess:
        "border-emerald-500 focus:border-emerald-400 focus:ring-emerald-400 text-white",
      select:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      selectError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
      uploadArea: "border-gray-600 bg-gray-800/50 hover:bg-gray-700/50",
      radioGroup: "bg-gray-800/50 border-gray-600",
      radioOption: "bg-gray-700 border-gray-600 hover:bg-gray-600",
      radioSelected: "bg-emerald-600 border-emerald-500 text-white",
    },
  };

  const currentColors = colors[theme];

  const validateChild = () => {
    try {
      createChildSchema.parse(childData);
      setErrors({});
      return true;
    } catch (error) {
      console.error("Validation error:", error);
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

  // Handles file selection for profile picture
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors({
          ...errors,
          profilePicture: "Veuillez sélectionner une image valide",
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({
          ...errors,
          profilePicture: "La taille de l'image ne doit pas dépasser 5MB",
        });
        return;
      }

      setProfilePicture(file);

      // Create preview URL for the selected image
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicturePreview(e.target.result);
      };
      reader.readAsDataURL(file);

      // Clear any previous profile picture errors
      const newErrors = { ...errors };
      delete newErrors.profilePicture;
      setErrors(newErrors);
    }
  };

  // Prevents default drag-over behavior
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handles file drop for profile picture
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      // Simulate an event object for handleFileSelect
      const fakeEvent = { target: { files: [file] } };
      handleFileSelect(fakeEvent);
    }
  };

  const uploadProfilePicture = async () => {
    if (!profilePicture) return;
    try {
      const res = await edgestore.publicFiles.upload({
        file: profilePicture,
        input: { type: "post" },
      });

      if (res) {
        return res.url;
      }
    } catch (error) {
      console.error("Erreur lors de l'upload de la photo de profil:", error);
      setErrors({
        profilePicture: "Erreur lors de l'upload de la photo de profil",
      });
      return null;
    }
  };

  const createChild = async (pictureLink) => {
    console.log(pictureLink);
    try {
      const response = await fetch(
        `http://localhost:3001/children?admin_id=${currentUser.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: childData.full_name,
            birth_date: childData.birth_date,
            gender: childData.gender,
            address: childData.address,
            city: childData.city,
            emergency_contact_name: childData.emergency_contact,
            emergency_contact_phone: childData.emergency_phone,
            secondary_emergency_contact: childData.secondary_emergency_contact,
            secondary_emergency_phone: childData.secondary_emergency_phone,
            class_group: childData.class_group,
            blood_type: childData.blood_type,
            informations: childData.informations.join(","),
            allergies: childData.allergies,
            besoins: childData.besoins.join(","),
            notes: childData.notes.join(","),
            vaccination_status: childData.vaccination_status,
            profile_picture: pictureLink || null,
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
        }, 1500);
      } else {
        setErrors({
          submit: data.message || "Erreur lors de la création de l'utilisateur",
        });
      }
    } catch (error) {
      console.error("Error creating child:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("start submit");

    if (!validateChild()) return;

    console.log("Validation passed, proceeding with submission");

    setIsLoading(true);

    try {
      const profilePictureUrl = await uploadProfilePicture();
      await createChild(profilePictureUrl);
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de l'enfant" });
    } finally {
      setIsLoading(false);
    }
  };

  // Resets form and closes modal
  const handleClose = () => {
    setSuccess(false);
    onClose();
  };

  const getInputClassName = (field) => {
    let baseClass = `w-full pl-12 pr-4 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`;

    if (errors[field]) {
      baseClass = baseClass.replace(
        currentColors.input,
        currentColors.inputError
      );
    } else if (
      field === "confirmPassword" &&
      childData.confirmPassword &&
      childData.password === childData.confirmPassword &&
      !errors.password // Only show success if password itself has no error
    ) {
      baseClass = baseClass.replace(
        currentColors.input,
        currentColors.inputSuccess
      );
    }

    return baseClass;
  };

  const getSelectClassName = (field) => {
    let baseClass = `w-full pl-12 pr-4 py-3 rounded-xl ${currentColors.select} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200 appearance-none`;

    if (errors[field]) {
      baseClass = baseClass.replace(
        currentColors.select,
        currentColors.selectError
      );
    }

    return baseClass;
  };

  useEffect(() => {
    console.log("Child data updated:", childData);
  }, [childData]);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`fixed inset-0 z-50 ${currentColors.bg} flex items-center justify-center p-4`}
          onClick={handleClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-2xl ${
                      theme === "dark" ? "bg-blue-900/40" : "bg-blue-100"
                    } border ${
                      theme === "dark" ? "border-blue-700" : "border-blue-200"
                    }`}
                  >
                    <Baby className={`w-6 h-6 text-blue-600`} />
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      Ajouter un Nouvel Enfant
                    </h2>
                    <p
                      className={`text-base tracking-wide ${currentColors.text.secondary}`}
                    >
                      Remplissez les informations ci-dessous
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  disabled={isLoading}
                  className={`p-2 rounded-lg ${currentColors.button.secondary} disabled:opacity-50`}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`p-4 mx-6 mt-6 rounded-xl ${
                    theme === "dark" ? "bg-emerald-900/40" : "bg-emerald-100"
                  } border ${
                    theme === "dark"
                      ? "border-emerald-700"
                      : "border-emerald-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle
                      className={`w-5 h-5 ${currentColors.text.success}`}
                    />
                    <p className={`font-medium ${currentColors.text.success}`}>
                      Enfant ajouté avec succès !
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {!success && (
                <>
                  {/* Profile Picture */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-3 ${currentColors.text.primary}`}
                    >
                      Photo de Profil (optionnel)
                    </label>
                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-full border-4 border-gray-300 overflow-hidden bg-gray-100 flex items-center justify-center">
                          {profilePicturePreview ? (
                            <img
                              src={profilePicturePreview}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User
                              className={`w-8 h-8 ${currentColors.text.secondary}`}
                            />
                          )}
                        </div>
                        {profilePicturePreview && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => {
                              setProfilePicture(null);
                              setProfilePicturePreview(null);
                              if (fileInputRef.current) {
                                fileInputRef.current.value = "";
                              }
                            }}
                            className={`absolute -top-2 -right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600`}
                          >
                            <X className="w-3 h-3" />
                          </motion.button>
                        )}
                      </div>

                      <div className="flex-1 w-full md:w-auto">
                        <div
                          className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-200 ${currentColors.uploadArea}`}
                          onDragOver={handleDragOver}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <div className="space-y-2">
                            <Camera
                              className={`w-6 h-6 mx-auto ${currentColors.text.secondary}`}
                            />
                            <p
                              className={`text-sm font-medium ${currentColors.text.primary}`}
                            >
                              Glissez une image ou cliquez
                            </p>
                            <p
                              className={`text-xs ${currentColors.text.secondary}`}
                            >
                              PNG, JPG, GIF jusqu'à 5MB
                            </p>
                          </div>
                        </div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="hidden"
                          disabled={isLoading}
                        />
                      </div>
                    </div>
                    {errors.profile_picture && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.profile_picture}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Full Name and Birth Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="full_name"
                      >
                        Nom Complet (Nom de famille_prénom)
                      </label>
                      <div className="relative">
                        <User
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="full_name"
                          value={childData.full_name}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              full_name: e.target.value,
                            }))
                          }
                          className={getInputClassName("full_name")}
                          placeholder="Nom complet de l'enfant"
                          disabled={isLoading}
                        />
                      </div>
                      {errors.full_name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.full_name}</span>
                        </motion.p>
                      )}
                    </div>

                    {/* Birth Date */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="birth_date"
                      >
                        Date de Naissance
                      </label>
                      <div className="relative">
                        <Calendar
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="date"
                          id="birth_date"
                          value={childData.birth_date}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              birth_date: e.target.value,
                            }))
                          }
                          className={getInputClassName("birth_date")}
                          disabled={isLoading}
                        />
                      </div>
                      {errors.birth_date && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.birth_date}</span>
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Gender and Class Group */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Gender */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="gender"
                      >
                        Genre
                      </label>
                      <div className="relative">
                        <FaGenderless
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <select
                          id="gender"
                          value={childData.gender}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              gender: e.target.value,
                            }))
                          }
                          className={getSelectClassName("gender")}
                          disabled={isLoading}
                        >
                          <option value="">Sélectionner un genre</option>
                          <option value="H">Garçon</option>
                          <option value="F">Fille</option>
                        </select>
                        {childData.gender === "H" ? (
                          <Mars
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : childData.gender === "F" ? (
                          <Venus
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        ) : (
                          <Users
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        )}
                      </div>
                      {errors.gender && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.gender}</span>
                        </motion.p>
                      )}
                    </div>

                    {/* Class Group */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="class_group"
                      >
                        Groupe/Classe
                      </label>
                      <div className="relative">
                        <Users
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="class_group"
                          value={childData.class_group}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              class_group: e.target.value,
                            }))
                          }
                          className={getInputClassName("class_group")}
                          placeholder="Ex: CP-A, CE1-B, Maternelle..."
                          disabled={isLoading}
                        />
                      </div>
                      {errors.class_group && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.class_group}</span>
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Address and City */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Address */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="address"
                      >
                        Adresse
                      </label>
                      <div className="relative">
                        <MapPin
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="address"
                          value={childData.address}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              address: e.target.value,
                            }))
                          }
                          className={getInputClassName("address")}
                          placeholder="Ex: 123 Rue de la Paix"
                          disabled={isLoading}
                        />
                      </div>
                      {errors.address && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.address}</span>
                        </motion.p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label
                        className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                        htmlFor="city"
                      >
                        Ville
                      </label>
                      <div className="relative">
                        <MapPin
                          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                        />
                        <input
                          type="text"
                          id="city"
                          value={childData.city}
                          onChange={(e) =>
                            setchildData((prev) => ({
                              ...prev,
                              city: e.target.value,
                            }))
                          }
                          className={getInputClassName("city")}
                          placeholder="Ex: Paris, Lyon, Marseille..."
                          disabled={isLoading}
                        />
                      </div>
                      {errors.city && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.city}</span>
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Emergency Contacts */}
                  <div className="space-y-4">
                    <h3
                      className={`text-lg font-semibold ${currentColors.text.primary}`}
                    >
                      Contacts d'Urgence
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Primary Emergency Contact */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="emergency_contact"
                        >
                          Contact d'Urgence Principal
                        </label>
                        <div className="relative">
                          <UserRound
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <input
                            type="text"
                            id="emergency_contact"
                            value={childData.emergency_contact}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                emergency_contact: e.target.value,
                              }))
                            }
                            className={getInputClassName("emergency_contact")}
                            placeholder="Nom du contact principal"
                            disabled={isLoading}
                          />
                        </div>
                        {errors.emergency_contact && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.emergency_contact}</span>
                          </motion.p>
                        )}
                      </div>

                      {/* Primary Emergency Phone */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="emergency_phone"
                        >
                          Téléphone d'Urgence Principal
                        </label>
                        <div className="relative">
                          <Phone
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <input
                            type="tel"
                            id="emergency_phone"
                            value={childData.emergency_phone}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                emergency_phone: e.target.value,
                              }))
                            }
                            className={getInputClassName("emergency_phone")}
                            placeholder="Ex: 0612345678"
                            disabled={isLoading}
                          />
                        </div>
                        {errors.emergency_phone && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.emergency_phone}</span>
                          </motion.p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Secondary Emergency Contact */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="secondary_emergency_contact"
                        >
                          Contact d'Urgence Secondaire (optionnel)
                        </label>
                        <div className="relative">
                          <UserRound
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <input
                            type="text"
                            id="secondary_emergency_contact"
                            value={childData.secondary_emergency_contact}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                secondary_emergency_contact: e.target.value,
                              }))
                            }
                            className={getInputClassName(
                              "secondary_emergency_contact"
                            )}
                            placeholder="Nom du contact secondaire"
                            disabled={isLoading}
                          />
                        </div>
                        {errors.secondary_emergency_contact && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.secondary_emergency_contact}</span>
                          </motion.p>
                        )}
                      </div>

                      {/* Secondary Emergency Phone */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="secondary_emergency_phone"
                        >
                          Téléphone d'Urgence Secondaire (optionnel)
                        </label>
                        <div className="relative">
                          <Phone
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <input
                            type="tel"
                            id="secondary_emergency_phone"
                            value={childData.secondary_emergency_phone}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                secondary_emergency_phone: e.target.value,
                              }))
                            }
                            className={getInputClassName(
                              "secondary_emergency_phone"
                            )}
                            placeholder="Ex: 0698765432"
                            disabled={isLoading}
                          />
                        </div>
                        {errors.secondary_emergency_phone && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.secondary_emergency_phone}</span>
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Medical Information */}
                  <div className="space-y-4">
                    <h3
                      className={`text-lg font-semibold ${currentColors.text.primary}`}
                    >
                      Informations Médicales
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Blood Type */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="blood_type"
                        >
                          Groupe Sanguin (optionnel)
                        </label>
                        <div className="relative">
                          <Heart
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <select
                            id="blood_type"
                            value={childData.blood_type}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                blood_type: e.target.value,
                              }))
                            }
                            className={getSelectClassName("blood_type")}
                            disabled={isLoading}
                          >
                            <option value="">
                              Sélectionner un groupe sanguin
                            </option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                          <Activity
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        </div>
                        {errors.blood_type && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.blood_type}</span>
                          </motion.p>
                        )}
                      </div>

                      {/* Vaccination Status */}
                      <div>
                        <label
                          className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          htmlFor="vaccination_status"
                        >
                          Statut Vaccinal (optionnel)
                        </label>
                        <div className="relative">
                          <Shield
                            className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                          />
                          <select
                            id="vaccination_status"
                            value={childData.vaccination_status}
                            onChange={(e) =>
                              setchildData((prev) => ({
                                ...prev,
                                vaccination_status: e.target.value,
                              }))
                            }
                            className={getSelectClassName("vaccination_status")}
                            disabled={isLoading}
                          >
                            <option value="">Sélectionner le statut</option>
                            <option value="COMPLETE">Complet</option>
                            <option value="INCOMPLETE">Incomplet</option>
                            <option value="UNKNOWN">Inconnu</option>
                          </select>
                          <Stethoscope
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary} pointer-events-none`}
                          />
                        </div>
                        {errors.vaccination_status && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                          >
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.vaccination_status}</span>
                          </motion.p>
                        )}
                      </div>
                    </div>
                    <div className="w-full grid-cols-1 p-4">
                      <div className="col-span-1">
                        <AllergySelector setChildData={setchildData} />
                      </div>
                    </div>
                    <div
                      className={`w-full p-4 ${currentColors.bg.secondary}
                         rounded-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-2`}
                    >
                      <ListInput
                        type="Information"
                        setchildData={setchildData}
                      />
                      <ListInput type="Besoins" setchildData={setchildData} />
                      <ListInput type="Notes" setchildData={setchildData} />
                    </div>
                  </div>

                  {/* General Submission Error */}
                  {errors.submit && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-4 rounded-xl ${
                        theme === "dark" ? "bg-red-900/40" : "bg-red-100"
                      } border ${
                        theme === "dark" ? "border-red-700" : "border-red-200"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <AlertCircle
                          className={`w-5 h-5 ${currentColors.text.error}`}
                        />
                        <p
                          className={`font-medium ${currentColors.text.error}`}
                        >
                          {errors.submit}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-4 pt-4">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      disabled={isLoading}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.secondary} disabled:opacity-50`}
                    >
                      Annuler
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isLoading}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.create} disabled:opacity-50 flex items-center justify-center space-x-2`}
                    >
                      {isLoading ? (
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      ) : (
                        <UserPlus className="w-5 h-5" />
                      )}
                      <span>
                        {isLoading ? "Création..." : "Créer l'Enfant"}
                      </span>
                    </motion.button>
                  </div>
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreateChildModal;
