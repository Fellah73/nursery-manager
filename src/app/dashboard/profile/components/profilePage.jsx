import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Camera,
  CheckCircle,
  Crown,
  Edit3,
  Mail,
  Save,
  Shield,
  User,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { RiParentFill } from "react-icons/ri";
import { z } from "zod";

const userDataSchema = z.object({
  name: z
    .string()
    .min(3, "Le prénom doit contenir au moins 3 caractères")
    .max(50, "Le prénom ne peut pas dépasser 50 caractères")
    .regex(
      /^[a-z\s'-]+$/,
      "Le prénom ne doit contenir que des lettres minuscule"
    )
    .optional(),
  familyName: z
    .string()
    .min(3, "Le nom de famille doit contenir au moins 3 caractères")
    .max(50, "Le nom de famille ne peut pas dépasser 50 caractères")
    .regex(
      /^[a-z\s'-]+$/,
      "Le nom de famille ne doit contenir que des lettres minuscule"
    )
    .optional(),
  email: z
    .string()
    .email("Adresse email invalide")
    .max(100, "L'email ne peut pas dépasser 100 caractères")
    .optional(),
  phone: z
    .string()
    .regex(
      /^(0)[5-7](\d{8})$/,
      "Le numéro de téléphone doit contenir 10 chiffres"
    )
    .or(z.literal("pas de téléphone fourni"))
    .optional(),
  address: z
    .string()
    .min(5, "L'adresse doit contenir au moins 5 caractères")
    .max(200, "L'adresse ne peut pas dépasser 200 caractères")
    .or(z.literal("pas d'adresse fournie"))
    .optional(),
});

const ProfilePage = () => {
  const { theme } = useTheme();
  const { edgestore } = useEdgeStore();
  const [profilePicture, setProfilePicture] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const { user, revalidateUser } = useUser();

  const [editedData, setEditedData] = useState(null);

  const colors = {
    light: {
      bg: "bg-pink-200",
      card: "bg-pink-100/80 backdrop-blur-xl",
      border: "border-pink-300",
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
      },
      input:
        "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 text-gray-800",
      inputError:
        "bg-white/70 border-red-500 focus:border-red-500 focus:ring-red-500 text-gray-800",
      hover: "hover:shadow-xl hover:shadow-emerald-100/50",
      success: "bg-emerald-100 text-emerald-800 border-emerald-200",
      error: "bg-red-100 text-red-800 border-red-200",
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
      card: "bg-gray-900/60 backdrop-blur-xl",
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
      },
      input:
        "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
      inputError:
        "bg-gray-700/50 border-red-500 focus:border-red-500 focus:ring-red-500 text-gray-100",
      hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
      success: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      error: "bg-red-900/40 text-red-300 border-red-700",
    },
  };

  const currentColors = colors[theme];

  const getRoleIcon = (role) => {
    switch (role) {
      case "SUPER_ADMIN":
        return Crown;
      case "ADMIN":
        return Shield;
      case "PARENT":
        return RiParentFill;
      default:
        return User;
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case "SUPER_ADMIN":
        return "Super Admin";
      case "ADMIN":
        return "Admin";
      case "PARENT":
        return "Parent";
      default:
        return "Utilisateur";
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setErrors({
          ...errors,
          profile_picture: "Seuls les fichiers image sont autorisés",
        });
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({
          ...errors,
          profile_picture: "L'image ne doit pas dépasser 5 MB",
        });
        return;
      }

      setProfilePicture(file);

      const reader = new FileReader();
      reader.onload = (e) => {
        setEditedData({ ...editedData, profile_picture: e.target.result });
        setErrors({ ...errors, profile_picture: undefined });
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    try {
      const dataToValidate = {
        name: editedData.name,
        familyName: editedData.familyName,
        email: editedData.email,
        phone: editedData.phone,
        address: editedData.address,
      };

      userDataSchema.parse(dataToValidate);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors = {};
        error.errors.forEach((err) => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleUpdateProfile = async (profileURL) => {
    try {
      const response = await fetch(
        `http://localhost:3001/users/profile/${user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: editedData.name || user.name,
            familyName: editedData.familyName || user.familyName,
            email: editedData.email || user.email,
            phone: Number(editedData.phone) || Number(user.phone),
            address: editedData.address || user.address,
            profile_picture: profileURL || user.profile_picture,
          }),
        }
      );

      const data = await response.json();
      if (data.success) {
        console.log("Profil mis à jour avec succès");
        setIsEditing(false);
        setSuccess(true);
        await revalidateUser();
        setEditedData(null);
      } else {
        setErrors({
          profile_picture:
            data.error ||
            data.message ||
            "Erreur lors de la mise à jour du profil",
        });
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour du profil:", error);
      setErrors({
        submit: "Erreur lors de la mise à jour du profil",
      });
    }
  };

  const handleImageUploadToCloud = async () => {
    if (!profilePicture) return;
    try {
      let res;
      if (user.profile_picture) {
        res = await edgestore.publicFiles.upload({
          file: profilePicture,
          options: {
            replaceTargetUrl: user.profile_picture,
          },
          input: { type: "post" },
        });
      } else {
        res = await edgestore.publicFiles.upload({
          file: profilePicture,
          input: { type: "post" },
        });
      }

      if (res) {
        return res.url;
      }
    } catch (error) {
      console.error("Erreur lors de l'upload de la photo de profil:", error);
      setErrors({
        profile_picture: "Erreur lors de l'upload de la photo de profil",
      });
      return null;
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSuccess(false);
      let imageURL = null;
      if (editedData.profile_picture) {
        const uploadedImageUrl = await handleImageUploadToCloud();
        if (uploadedImageUrl) {
          imageURL = uploadedImageUrl;
        }
      }

      await handleUpdateProfile(imageURL);
    } catch (error) {
      setErrors({ submit: "Une erreur s'est produite lors de la sauvegarde" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData(null);
    setErrors({});
    setSuccess(false);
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

  const RoleIcon = getRoleIcon(user ? user.role : "USER");

  const ErrorMessage = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center space-x-2 text-red-500 text-sm mt-1"
    >
      <AlertCircle className="w-4 h-4" />
      <span>{message}</span>
    </motion.div>
  );

  const SuccessMessage = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`flex items-center space-x-2 p-3 rounded-lg ${currentColors.success} mb-4`}
    >
      <CheckCircle className="w-5 h-5" />
      <span>{message}</span>
    </motion.div>
  );

  return (
    <div
      className={`h-[2000px] ${currentColors.bg} p-4 md:p-6 transition-all duration-500`}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`flex items-center space-x-2 p-3 rounded-lg ${currentColors.success} mb-4`}
            onAnimationComplete={() => {
              setTimeout(() => {
                setSuccess(false);
              }, 5000);
            }}
          >
            <CheckCircle className="w-5 h-5" />
            <span>Profil mis à jour avec succès!</span>
          </motion.div>
        )}

        {/* Submit Error */}
        {errors.submit && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center space-x-2 p-3 rounded-lg ${currentColors.error} mb-4`}
          >
            <AlertCircle className="w-5 h-5" />
            <span>{errors.submit}</span>
          </motion.div>
        )}

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-y-8 md:gap-y-4 gap-x-28">
          {/* Profile Card */}
          <motion.div
            variants={itemVariants}
            className={`${currentColors.card} ${currentColors.border} flex-1 flex items-center justify-center h-56 border rounded-2xl shadow-lg`}
          >
            {/* Profile Info */}
            <div className="p-6">
              <div className="flex flex-row items-center justify-center gap-x-6 md:gap-x-8 relative">
                {/* Profile Picture */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
                    {user && (
                      <>
                        {!isEditing ? (
                          <>
                            {user.profile_picture ? (
                              <img
                                src={user.profile_picture}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-400">
                                <User className="w-16 h-16 text-white" />
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            {editedData?.profile_picture ? (
                              <img
                                src={editedData.profile_picture}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <>
                                {user.profile_picture ? (
                                  <img
                                    src={user.profile_picture}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-400">
                                    <User className="w-16 h-16 text-white" />
                                  </div>
                                )}
                              </>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </div>
                  {isEditing && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-2 right-2 p-2 bg-emerald-500 text-white rounded-full shadow-lg hover:bg-emerald-600 transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                    </motion.button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                {/* User Info */}
                {user && (
                  <div className="flex flex-col gap-y-2">
                    <div className="flex flex-col md:flex-row md:items-center md:space-x-3 mb-2">
                      <h2
                        className={`text-2xl tracking-wide font-bold ${currentColors.text.primary}`}
                      >
                        {user.name} {user.familyName}
                      </h2>
                      <div
                        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${
                          user.role === "SUPER_ADMIN"
                            ? "bg-purple-100 text-purple-800 border border-purple-300"
                            : "bg-blue-100 text-blue-800 border border-blue-300"
                        }`}
                      >
                        <RoleIcon className="w-4 h-4" />
                        <span>{getRoleLabel(user.role)}</span>
                      </div>
                    </div>
                    <p
                      className={`${currentColors.text.secondary} text-base mb-2`}
                    >
                      Membre depuis{" "}
                      {new Date(user.created_at).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                      })}
                    </p>
                  </div>
                )}
              </div>
              {/* Profile Picture Error */}
              {errors.profile_picture && (
                <div className="mt-4 flex justify-center">
                  <ErrorMessage message={errors.profile_picture} />
                </div>
              )}
            </div>
          </motion.div>

          {/* buttons*/}
          <motion.div
            variants={itemVariants}
            className={`flex flex-col items-center justify-center gap-y-4  rounded-2xl  p-12 md:p-6 md:w-64`}
          >
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className={`w-full px-4 py-4 rounded-xl ${currentColors.button.primary} font-medium shadow-lg flex items-center justify-center space-x-2`}
              >
                <Edit3 className="size-6 mr-4" />
                <span className=" tracking-wider text-base">Modifier</span>
              </motion.button>
            ) : (
              <div className="flex flex-col w-full gap-y-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancel}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-4 rounded-xl ${
                    currentColors.button.secondary
                  } font-medium shadow-lg flex items-center justify-center space-x-2 ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <X className="size-6 mr-4" />
                  <span className="tracking-wider text-base">Annuler</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-4 rounded-xl ${
                    currentColors.button.primary
                  } font-medium shadow-lg flex items-center justify-center space-x-2 ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-4"></div>
                      <span className="tracking-wider text-base">
                        Sauvegarde...
                      </span>
                    </>
                  ) : (
                    <>
                      <Save className="size-6 mr-4" />
                      <span className="tracking-wider text-base">
                        Sauvegarder
                      </span>
                    </>
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Personal Information */}
          {user && (
            <motion.div
              variants={itemVariants}
              className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg`}
            >
              <h3
                className={`text-xl font-semibold ${currentColors.text.primary} mb-6 flex items-center`}
              >
                <User
                  className={`size-8 tracking-wider ${currentColors.text.accent} mr-5`}
                />
                Informations personnelles
              </h3>
              <div className="space-y-4 flex flex-col gap-y-4  p-8">
                <div>
                  <label
                    className={`block text-base font-medium ${currentColors.text.secondary} mb-2`}
                  >
                    Prénom
                  </label>
                  {isEditing ? (
                    <div>
                      <input
                        type="text"
                        placeholder={user.name}
                        value={editedData?.name}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            name: e.target.value,
                          })
                        }
                        className={`w-full tracking-wider px-3 py-2 rounded-lg ${
                          errors.name
                            ? currentColors.inputError
                            : currentColors.input
                        } border focus:ring-2 focus:ring-opacity-50`}
                      />
                      {errors.name && <ErrorMessage message={errors.name} />}
                    </div>
                  ) : (
                    <p
                      className={`${currentColors.text.primary} tracking-wider font-medium`}
                    >
                      {user.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className={`block text-base tracking-wider font-medium ${currentColors.text.secondary} mb-2`}
                  >
                    Nom de famille
                  </label>
                  {isEditing ? (
                    <div>
                      <input
                        type="text"
                        placeholder={user.familyName}
                        value={editedData?.familyName}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            familyName: e.target.value,
                          })
                        }
                        className={`w-full tracking-wider px-3 py-2 rounded-lg ${
                          errors.familyName
                            ? currentColors.inputError
                            : currentColors.input
                        } border focus:ring-2 focus:ring-opacity-50`}
                      />
                      {errors.familyName && (
                        <ErrorMessage message={errors.familyName} />
                      )}
                    </div>
                  ) : (
                    <p
                      className={`${currentColors.text.primary} font-medium tracking-wider`}
                    >
                      {user.familyName}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Contact Information */}
          {user && (
            <motion.div
              variants={itemVariants}
              className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg`}
            >
              <h3
                className={`text-xl font-semibold tracking-wider ${currentColors.text.primary} mb-6 flex items-center`}
              >
                <Mail className={`size-8 ${currentColors.text.accent} mr-5`} />
                Informations de contact
              </h3>
              <div className="flex flex-col gap-y-4 p-8 space-y-4">
                <div>
                  <label
                    className={`block text-base tracking-wider font-medium ${currentColors.text.secondary} mb-2`}
                  >
                    Adresse email
                  </label>
                  {isEditing ? (
                    <div>
                      <input
                        type="email"
                        placeholder={user.email}
                        value={editedData?.email}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            email: e.target.value,
                          })
                        }
                        className={`w-full px-3 py-2 tracking-wider rounded-lg ${
                          errors.email
                            ? currentColors.inputError
                            : currentColors.input
                        } border focus:ring-2 focus:ring-opacity-50`}
                      />
                      {errors.email && <ErrorMessage message={errors.email} />}
                    </div>
                  ) : (
                    <p
                      className={`${currentColors.text.primary} font-medium tracking-wider`}
                    >
                      {user.email}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className={`block text-base font-medium ${currentColors.text.secondary} mb-2`}
                  >
                    Téléphone
                  </label>
                  {isEditing ? (
                    <div>
                      <input
                        type="tel"
                        placeholder={user.phone}
                        value={editedData?.phone}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            phone: e.target.value,
                          })
                        }
                        className={`w-full tracking-wider px-3 py-2 rounded-lg ${
                          errors.phone
                            ? currentColors.inputError
                            : currentColors.input
                        } border focus:ring-2 focus:ring-opacity-50`}
                      />
                      {errors.phone && <ErrorMessage message={errors.phone} />}
                    </div>
                  ) : (
                    <p
                      className={`${currentColors.text.primary} font-medium tracking-wider`}
                    >
                      {user.phone}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className={`block text-base font-medium ${currentColors.text.secondary} mb-2`}
                  >
                    Adresse
                  </label>
                  {isEditing ? (
                    <div>
                      <input
                        type="text"
                        placeholder={user.address}
                        value={editedData?.address}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            address: e.target.value,
                          })
                        }
                        className={`w-full px-3 py-2 tracking-wider rounded-lg ${
                          errors.address
                            ? currentColors.inputError
                            : currentColors.input
                        } border focus:ring-2 focus:ring-opacity-50`}
                      />
                      {errors.address && (
                        <ErrorMessage message={errors.address} />
                      )}
                    </div>
                  ) : (
                    <p
                      className={`${currentColors.text.primary} font-medium tracking-wider`}
                    >
                      {user.address}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
