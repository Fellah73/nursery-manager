import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  X,
  CheckCircle,
  AlertCircle,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import { useState, useRef } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { z } from "zod";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { tr } from "date-fns/locale";

// Profile validation schema
const profileSchema = z.object({
  email: z
    .string()
    .email("Veuillez entrer une adresse email valide")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .regex(/^[+]?[\d\s\-\(\)]+$/, "Format de téléphone invalide")
    .min(9, "Le numéro de téléphone doit contenir au moins 9 chiffres")
    .optional()
    .or(z.literal("")),
  address: z
    .string()
    .min(5, "L'adresse doit contenir au moins 5 caractères")
    .max(200, "L'adresse ne peut pas dépasser 200 caractères")
    .optional()
    .or(z.literal("")),
});

const UpdateProfileModal = ({ isOpen, onClose, user, setIsUpdated }) => {
  const { theme } = useTheme();
  const fileInputRef = useRef(null);

  const [profileData, setProfileData] = useState({
    email: "",
    phone: "",
    address: "",
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState(
    user?.profile_picture || null
  );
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
        upload:
          "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white",
      },
      input:
        "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
      inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
      uploadArea: "border-gray-300 bg-gray-50 hover:bg-gray-100",
      uploadAreaActive: "border-emerald-500 bg-emerald-50",
    },
    dark: {
      bg: "bg-black/70",
      modal: "bg-gray-900/95 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
        error: "text-white",
        success: "text-emerald-400",
      },
      button: {
        primary:
          "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
        secondary:
          "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
        upload:
          "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white",
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
      inputError:
        "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
      uploadArea: "border-gray-600 bg-gray-800/50 hover:bg-gray-700/50",
      uploadAreaActive: "border-emerald-500 bg-emerald-900/30",
    },
  };

  const currentColors = colors[theme];

  const validateProfile = () => {
    try {
      profileSchema.parse(profileData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors = {};
        error.errors.forEach((err) => {
          const field = err.path[0];
          newErrors[field] = err.message;
        });
        setErrors(newErrors);
      } else {
        setErrors({ submit: "Une erreur inattendue s'est produite" });
      }
      return false;
    }
  };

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

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicturePreview(e.target.result);
      };
      reader.readAsDataURL(file);

      // Clear any previous errors
      const newErrors = { ...errors };
      delete newErrors.profilePicture;
      setErrors(newErrors);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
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

  useEffect(() => {
    if (user) {
      console.log("new pfp", profilePicture);
    }
  }, [profilePicture]);

  const updateProfile = async (profileURL) => {
    try {
      const response = await fetch(`http://localhost:3001/users/${user.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          admin_id: currentUser.id,
          email: profileData.email,
          phone: profileData.phone,
          address: profileData.address,
          profile_picture: profileURL,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setIsUpdated(true);
        console.log("Profil mis à jour avec succès");
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setErrors({
          submit:
            data.message ||
            data.error ||
            "Erreur lors de la mise à jour du profil",
        });
        setSuccess(false);
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour du profil:", error);
      setErrors({
        submit: "Erreur lors de la mise à jour du profil",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateProfile()) return;

    setIsLoading(true);

    try {
      let profileURL;
      if (profilePicture) {
        const url = await uploadProfilePicture();
        if (url) {
          profileURL = url;
        }
      }
      await updateProfile(profileURL);
    } catch (error) {
      setErrors({ submit: "Erreur lors de la mise à jour du profil" });
    } finally {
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
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {user && user.profile_picture ? (
                    <img
                      src={user.profile_picture}
                      alt=""
                      className="w-12 h-12 rounded-full"
                    />
                  ) : (
                    <div
                      className={`p-3 rounded-2xl ${
                        theme === "dark"
                          ? "bg-emerald-900/40"
                          : "bg-emerald-100"
                      } border ${
                        theme === "dark"
                          ? "border-emerald-700"
                          : "border-emerald-200"
                      }`}
                    >
                      <User className={`size-6 ${currentColors.text.accent}`} />
                    </div>
                  )}
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      Mettre à Jour le Profil
                    </h2>
                    {user && (
                      <p
                        className={`text-base tracking-wide ${currentColors.text.secondary}`}
                      >
                        {user.name} {user.familyName}
                      </p>
                    )}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  disabled={isLoading}
                  className={`p-2 rounded-lg ${currentColors.button.secondary} disabled:opacity-50`}
                >
                  <X className="size-5" />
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
                      className={`size-5 ${currentColors.text.success}`}
                    />
                    <p className={`font-medium ${currentColors.text.success}`}>
                      Profil mis à jour avec succès !
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <div className="p-6 space-y-6">
              {!success && (
                <>
                  {/* Profile Picture */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-3 ${currentColors.text.primary}`}
                    >
                      Photo de Profil
                    </label>
                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                      {/* Current/Preview Image */}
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
                              className={`size-8 ${currentColors.text.secondary}`}
                            />
                          )}
                        </div>
                        {profilePicturePreview && (
                          <motion.button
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
                            <X className="size-3" />
                          </motion.button>
                        )}
                      </div>

                      {/* Upload Area */}
                      <div className="flex-1 w-full md:w-auto">
                        <div
                          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${currentColors.uploadArea}`}
                          onDragOver={handleDragOver}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <div className="space-y-2">
                            <Camera
                              className={`size-8 mx-auto ${currentColors.text.secondary}`}
                            />
                            <p
                              className={`text-sm font-medium ${currentColors.text.primary}`}
                            >
                              Glissez une image ou cliquez pour sélectionner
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
                    {errors.profilePicture && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.profilePicture}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                      htmlFor="email"
                    >
                      Adresse Email
                    </label>
                    <div className="relative">
                      <Mail
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 size-5 ${currentColors.text.secondary}`}
                      />
                      <input
                        type="email"
                        id="email"
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className={getInputClassName("email")}
                        placeholder={user?.email || "Entrez votre email"}
                        disabled={isLoading}
                      />
                    </div>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.email}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                      htmlFor="phone"
                    >
                      Numéro de Téléphone
                    </label>
                    <div className="relative">
                      <Phone
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 size-5 ${currentColors.text.secondary}`}
                      />
                      <input
                        type="tel"
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className={getInputClassName("phone")}
                        placeholder={user?.phone || "0550 12 34 56 "}
                        disabled={isLoading}
                      />
                    </div>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.phone}</span>
                      </motion.p>
                    )}
                  </div>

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
                        className={`absolute left-3 top-3 size-5 ${currentColors.text.secondary}`}
                      />
                      <textarea
                        id="address"
                        value={profileData.address}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        className={`${getInputClassName(
                          "address"
                        )} min-h-[100px] resize-none pt-3`}
                        placeholder={user?.address || "Algerie, Alger"}
                        disabled={isLoading}
                        rows={3}
                      />
                    </div>
                    {errors.address && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.address}</span>
                      </motion.p>
                    )}
                  </div>
                </>
              )}

              {/* Submit Error */}
              {errors.submit && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl ${
                    theme === "dark" ? "bg-red-900/40" : "bg-red-100"
                  } border ${
                    theme === "dark" ? "border-red-700" : "border-red-200"
                  }`}
                >
                  <p
                    className={`text-sm flex items-center space-x-2 ${currentColors.text.error}`}
                  >
                    <AlertCircle className="size-4" />
                    <span>{errors.submit}</span>
                  </p>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                {!success && (
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      disabled={isLoading}
                      className={`w-full sm:w-auto px-6 py-3 rounded-xl ${currentColors.button.secondary} font-medium shadow-lg disabled:opacity-50`}
                    >
                      Annuler
                    </motion.button>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit}
                      disabled={
                        isLoading ||
                        (!profileData.email &&
                          !profileData.phone &&
                          !profileData.address &&
                          !profilePicture)
                      }
                      className={`w-full sm:w-auto px-6 py-3 rounded-xl ${currentColors.button.primary} font-medium shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50`}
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
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          <span>Mise à jour...</span>
                        </>
                      ) : (
                        <>
                          <User className="size-5" />
                          <span>Mettre à Jour</span>
                        </>
                      )}
                    </motion.button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default UpdateProfileModal;
