import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Lock,
  LockIcon,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import {
  modalVariants,
  overlayVariants,
  updatePasswordModalColors,
} from "./usersStaticData";
import config from "@/config/environment";

const passwordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères")
      .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule")
      .regex(/[a-z]/, "Le mot de passe doit contenir au moins une minuscule")
      .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

const PasswordUpdateModal = ({ isOpen, onClose, user }) => {
  const { theme } = useTheme();
  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    newPassword: false,
    confirmPassword: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useUser();

  const currentColors = updatePasswordModalColors[theme];

  const validatePasswords = () => {
    try {
      passwordSchema.parse(passwords);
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

  const resetPasswords = async () => {
    try {
      const response = await fetch(
        `${config.apiUrl}/users/${user.id}/password`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            admin_id: currentUser.id,
            newPassword: passwords.newPassword,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la réinitialisation des mots de passe");
      }

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setErrors({
          submit:
            data.error ||
            "Erreur lors de la réinitialisation des mots de passe",
        });
        setSuccess(false);
      }
    } catch (error) {
      console.error(
        "Erreur lors de la réinitialisation des mots de passe:",
        error
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validatePasswords()) return;

    setIsLoading(true);

    try {
      await resetPasswords();
    } catch (error) {
      setErrors({ submit: "Erreur lors de la mise à jour du mot de passe" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setPasswords({ newPassword: "", confirmPassword: "" });
      setErrors({});
      setSuccess(false);
      onClose();
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const getInputClassName = (field) => {
    let baseClass = `w-full pl-12 pr-12 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`;

    if (errors[field]) {
      baseClass = baseClass.replace(
        currentColors.input,
        currentColors.inputError
      );
    } else if (
      field === "confirmPassword" &&
      passwords.confirmPassword &&
      passwords.newPassword === passwords.confirmPassword
    ) {
      baseClass = baseClass.replace(
        currentColors.input,
        currentColors.inputSuccess
      );
    }

    return baseClass;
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
            className={`${currentColors.modal} ${currentColors.border} border rounded-2xl shadow-2xl w-full max-w-md`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`p-4 border-b ${currentColors.border}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-2xl ${
                      theme === "dark" ? "bg-emerald-900/40" : "bg-emerald-100"
                    } border ${
                      theme === "dark"
                        ? "border-emerald-700"
                        : "border-emerald-200"
                    }`}
                  >
                    <Lock className={`size-6 ${currentColors.text.accent}`} />
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold tracking-wider ${currentColors.text.primary}`}
                    >
                      Réinitialiser le Mot de Passe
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
                      Mot de passe mis à jour avec succès !
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <div className="p-6 space-y-6">
              {!success && (
                <>
                  {/* New Password */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                      htmlFor="newPassword"
                    >
                      Nouveau Mot de Passe
                    </label>
                    <div className="relative">
                      <Shield
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 size-5 ${currentColors.text.secondary}`}
                      />
                      <input
                        type={showPasswords.newPassword ? "text" : "password"}
                        id="newPassword"
                        value={passwords.newPassword}
                        onChange={(e) =>
                          setPasswords((prev) => ({
                            ...prev,
                            newPassword: e.target.value,
                          }))
                        }
                        className={getInputClassName("newPassword")}
                        placeholder="Entrez le nouveau mot de passe"
                        disabled={isLoading}
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => togglePasswordVisibility("newPassword")}
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full focus:outline-none ${currentColors.text.secondary} hover:${currentColors.text.primary}`}
                        disabled={isLoading}
                      >
                        {showPasswords.newPassword ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </motion.button>
                    </div>
                    {errors.newPassword && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.newPassword}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      className={`block text-sm font-semibold tracking-wider mb-2 ${currentColors.text.primary}`}
                      htmlFor="confirmPassword"
                    >
                      Confirmer le Mot de Passe
                    </label>
                    <div className="relative">
                      <LockIcon
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 size-5 ${currentColors.text.secondary}`}
                      />
                      <input
                        type={
                          showPasswords.confirmPassword ? "text" : "password"
                        }
                        id="confirmPassword"
                        value={passwords.confirmPassword}
                        onChange={(e) =>
                          setPasswords((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value,
                          }))
                        }
                        className={getInputClassName("confirmPassword")}
                        placeholder="Confirmez le nouveau mot de passe"
                        disabled={isLoading}
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          togglePasswordVisibility("confirmPassword")
                        }
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full focus:outline-none ${currentColors.text.secondary} hover:${currentColors.text.primary}`}
                        disabled={isLoading}
                      >
                        {showPasswords.confirmPassword ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </motion.button>
                      {passwords.confirmPassword &&
                        passwords.newPassword === passwords.confirmPassword && (
                          <CheckCircle
                            className={`absolute right-12 top-1/2 transform -translate-y-1/2 size-5 ${currentColors.text.success}`}
                          />
                        )}
                    </div>
                    {errors.confirmPassword && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-sm mt-2 flex items-center space-x-1 ${currentColors.text.error}`}
                      >
                        <AlertCircle className="size-4" />
                        <span>{errors.confirmPassword}</span>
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
              <div className="flex items-center justify-end space-x-4 pt-4">
                {!success && (
                  <>
                    {/* Close Button */}
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      disabled={isLoading}
                      className={`px-6 py-3 rounded-xl ${currentColors.button.secondary} font-medium shadow-lg disabled:opacity-50`}
                    >
                      Annuler
                    </motion.button>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit}
                      disabled={
                        isLoading ||
                        !passwords.newPassword ||
                        !passwords.confirmPassword
                      }
                      className={`px-6 py-3 rounded-xl ${currentColors.button.primary} font-medium shadow-lg flex items-center space-x-2 disabled:opacity-50`}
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
                          <Lock className="size-5" />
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

export default PasswordUpdateModal;
