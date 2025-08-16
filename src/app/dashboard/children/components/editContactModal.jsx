import { useTheme } from "@/contexts/ThemeContext";
import { set } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle,
  MapPin,
  Phone,
  Save,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  emergency_contact: z.string().min(1, "Le contact d'urgence est requis"),
  emergency_phone: z
    .string()
    .min(10, "Le numéro de téléphone d'urgence doit contenir 10 chiffres")
    .refine((value) => /^(05|06|07)[0-9]{8}$/.test(value), {
      message:
        "Le numéro doit commencer par 05, 06 ou 07 et contenir 10 chiffres",
    }),
  secondary_emergency_contact: z.string().optional(),
  secondary_emergency_phone: z
    .string()
    .optional()
    .refine((value) => value === "" || /^(05|06|07)[0-9]{8}$/.test(value), {
      message:
        "Le numéro secondaire doit commencer par 05, 06 ou 07 et contenir 10 chiffres",
    }),
  address: z
    .string()
    .min(1, "L'adresse est requise")
    .max(100, "L'adresse ne doit pas dépasser 100 caractères"),
  city: z
    .string()
    .min(1, "La ville est requise")
    .max(50, "La ville ne doit pas dépasser 50 caractères"),
});

const EditContactModal = ({
  isOpen,
  onClose,
  childData,
  setChildData,
  type = "contact", // "contact" or "address"
}) => {
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    emergency_contact: "",
    emergency_phone: "",
    secondary_emergency_contact: "",
    secondary_emergency_phone: "",
    address: "",
    city: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (childData && isOpen) {
      setFormData({
        emergency_contact: childData.emergency_contact || "",
        emergency_phone: childData.emergency_phone || "",
        secondary_emergency_contact:
          childData.secondary_emergency_contact || "",
        secondary_emergency_phone: childData.secondary_emergency_phone || "",
        address: childData.address || "",
        city: childData.city || "",
      });
      setErrors({});
      setSuccess(false);
    }
  }, [childData, isOpen]);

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
        save: "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
      },
      input:
        "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
      inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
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
        save: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      inputError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
    },
  };

  const currentColors = colors[theme];

  const validateForm = () => {
    try {
      if (type === "contact") {
        // Validate only contact fields
        const contactData = {
          emergency_contact: formData.emergency_contact,
          emergency_phone: formData.emergency_phone,
          secondary_emergency_contact: formData.secondary_emergency_contact,
          secondary_emergency_phone: formData.secondary_emergency_phone,
        };
        contactSchema.partial({ address: true, city: true }).parse(contactData);
      } else {
        // Validate only address fields
        const addressData = {
          address: formData.address,
          city: formData.city,
        };
        contactSchema
          .partial({
            emergency_contact: true,
            emergency_phone: true,
            secondary_emergency_contact: true,
            secondary_emergency_phone: true,
          })
          .parse(addressData);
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
      }
      return false;
    }
  };

  const onSave = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/children/${childData.id}/${type}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body:
            type === "contact"
              ? JSON.stringify({
                  emergency_contact: formData.emergency_contact,
                  emergency_phone: formData.emergency_phone,
                  secondary_emergency_contact:
                    formData.secondary_emergency_contact,
                  secondary_emergency_phone: formData.secondary_emergency_phone,
                })
              : JSON.stringify({
                  address: formData.address,
                  city: formData.city,
                }),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour des données");
      }
      const data = await response.json();
      if (data.success) {
        setChildData((prev) => ({
          ...prev,
          ...(type === "address"
            ? {
                address: formData.address,
                city: formData.city,
              }
            : {
                emergency_contact: formData.emergency_contact,
                emergency_phone: formData.emergency_phone,
                secondary_emergency_contact:
                  formData.secondary_emergency_contact,
                secondary_emergency_phone: formData.secondary_emergency_phone,
              }),
        }));

        setTimeout(() => {
          setSuccess(true);
          setTimeout(() => {
            onClose();
          }, 1000);
        }, 1000);
      } else {
        setSuccess(false);
      }
    } catch (error) {
      console.error("Error updating contact:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await onSave();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la sauvegarde" });
      setIsLoading(false);
    }
  };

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
    }

    return baseClass;
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const getModalTitle = () => {
    if (type === "contact") return "Modifier les Contacts d'Urgence";
    return "Modifier l'Adresse";
  };

  const getModalIcon = () => {
    if (type === "contact") return <Phone className="w-6 h-6 text-blue-600" />;
    return <MapPin className="w-6 h-6 text-green-600" />;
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
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-2xl ${
                      theme === "dark"
                        ? type === "contact"
                          ? "bg-blue-900/40"
                          : "bg-green-300/90"
                        : type === "contact"
                        ? "bg-blue-200"
                        : "bg-green-100"
                    } border ${
                      type === "contact"
                        ? "border-blue-700"
                        : "border-green-600"
                    }`}
                  >
                    {getModalIcon()}
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      {getModalTitle()}
                    </h2>
                    <p
                      className={`text-base tracking-wide ${currentColors.text.secondary}`}
                    >
                      {childData?.full_name}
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
                      {type === "contact"
                        ? "Contacts mis à jour avec succès !"
                        : "Adresse mise à jour avec succès !"}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {!success && (
                <>
                  {type === "contact" ? (
                    // Contact Fields
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Primary Emergency Contact */}
                        <div>
                          <label
                            className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          >
                            Contact d'Urgence Principal
                          </label>
                          <div className="relative">
                            <User
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="text"
                              value={formData.emergency_contact}
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                          >
                            Téléphone d'Urgence Principal
                          </label>
                          <div className="relative">
                            <Phone
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="tel"
                              value={formData.emergency_phone}
                              onChange={(e) =>
                                setFormData((prev) => ({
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

                        {/* Secondary Emergency Contact */}
                        <div>
                          <label
                            className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          >
                            Contact d'Urgence Secondaire (optionnel)
                          </label>
                          <div className="relative">
                            <User
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="text"
                              value={formData.secondary_emergency_contact}
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                          >
                            Téléphone d'Urgence Secondaire (optionnel)
                          </label>
                          <div className="relative">
                            <Phone
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="tel"
                              value={formData.secondary_emergency_phone}
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                  ) : (
                    // Address Fields
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 gap-6">
                        {/* Address */}
                        <div>
                          <label
                            className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                          >
                            Adresse
                          </label>
                          <div className="relative">
                            <MapPin
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="text"
                              value={formData.address}
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                          >
                            Ville
                          </label>
                          <div className="relative">
                            <MapPin
                              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${currentColors.text.secondary}`}
                            />
                            <input
                              type="text"
                              value={formData.city}
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                    </div>
                  )}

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
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${currentColors.button.save} disabled:opacity-50 flex items-center justify-center space-x-2`}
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
                        <Save className="w-5 h-5" />
                      )}
                      <span>{isLoading ? "Sauvegarde..." : "Sauvegarder"}</span>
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

export default EditContactModal;
