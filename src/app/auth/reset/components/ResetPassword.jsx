import { useToast } from "@/components/ui/use-toast";
import config from "@/config/environment";
import { motion } from "framer-motion";
import { Key, Mail, Sparkles, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import Cookies from "js-cookie";

const GetEmailSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est requis")
    .email("Format d'email invalide")
    .refine((email) => email.endsWith("@gmail.com"), {
      message: "L'email doit se terminer par @gmail.com",
    }),
});

const GetSecretAnswerSchema = z.object({
  secretAnswer: z
    .string()
    .min(3, "La réponse secrète doit contenir au moins 3 caractères"),
});

const ResetPasswordSchema = z.object({
  newPassword: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .max(20, "Le mot de passe ne peut pas dépasser 20 caractères")
    .regex(
      /[a-z]/,
      "Le mot de passe doit contenir au moins une lettre minuscule"
    )
    .regex(
      /[A-Z]/,
      "Le mot de passe doit contenir au moins une lettre majuscule"
    )
    .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre"),
});

export const ResetPasswordForm = () => {
  const [formData, setFormData] = useState({
    email: "",
  });

  const [steps, setSteps] = useState(1);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [secretQuestion, setSecretQuestion] = useState("");
  const [secretAnswer, setSecretAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { toast } = useToast();
  const router = useRouter();

  const handlePasswordReset = async (validatedData) => {
    switch (steps) {
      case 1:
        try {
          const response = await fetch(
            `${config.apiUrl}/auth/forgot-password?email=${validatedData.email}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          const data = await response.json();

          if (data.success) {
            setSteps(2);
            setSecretQuestion(data.question);
          } else {
            toast({
              title: "Email non trouvé",
              description: data.message || "Vérifiez votre adresse email",
              variant: "error",
              animation: "pulse",
              size: "playful",
              duration: 5000,
            });
          }
        } catch (error) {
          console.error("Erreur de vérification email:", error);
          toast({
            title: "Erreur de connexion",
            description: "Impossible de vérifier votre email actuellement",
            variant: "error",
            animation: "pulse",
            size: "playful",
            duration: 5000,
          });
        }
        break;

      case 2:
        try {
          // Verify secret answer
          const response = await fetch(
            `${config.apiUrl}/auth/verify-secret-answer?email=${formData.email}&questionId=${secretQuestion.id}&answer=${secretAnswer}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          const data = await response.json();

          if (data.success) {
            toast({
              title: "Réponse correcte !",
              description: "Définissez votre nouveau mot de passe",
              variant: "success",
              size: "playful",
              animation: "bounce",
              duration: 3000,
            });
            setSteps(3);
          } else {
            toast({
              title: "Réponse incorrecte",
              description: "Votre réponse secrète ne correspond pas",
              variant: "error",
              animation: "pulse",
              size: "playful",
              duration: 5000,
            });
          }
        } catch (error) {
          console.error("Erreur de vérification réponse:", error);
          toast({
            title: "Erreur de traitement",
            description: "Impossible de vérifier votre réponse actuellement",
            variant: "error",
            animation: "pulse",
            size: "playful",
            duration: 5000,
          });
        }
        break;

      case 3:
        try {
          // Reset password
          const response = await fetch(`${config.apiUrl}/auth/reset-password`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
              email: formData.email,
              password: newPassword,
            }),
          });

          const data = await response.json();

          if (data.success) {
            toast({
              title: "Mot de passe réinitialisé !",
              description:
                "Vous pouvez maintenant vous connecter avec votre nouveau mot de passe",
              variant: "celebration",
              size: "playful",
              animation: "bounce",
              duration: 4000,
            });

            Cookies.set("nextAuthToken", data.token, {
              secure: true,
              sameSite: "none",
              expires: 0.041,
              path: "/",
            });

            setTimeout(() => {
              router.push("/dashboard");
            }, 4000);
          } else {
            toast({
              title: "Échec de la réinitialisation",
              description:
                data.message ||
                "Impossible de réinitialiser votre mot de passe",
              variant: "error",
              animation: "pulse",
              size: "playful",
              duration: 5000,
            });
          }
        } catch (error) {
          console.error("Erreur de réinitialisation:", error);
          toast({
            title: "Erreur de connexion",
            description:
              "Impossible de réinitialiser votre mot de passe actuellement",
            variant: "error",
            animation: "pulse",
            size: "playful",
            duration: 5000,
          });
        }
        break;

      default:
        console.error("Étape inconnue:", steps);
        toast({
          title: "Erreur système",
          description: "Une erreur inattendue s'est produite",
          variant: "error",
          animation: "pulse",
          size: "playful",
          duration: 5000,
        });
    }

    setIsSubmitting(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      switch (steps) {
        case 1:
          try {
            const validatedData = GetEmailSchema.parse(formData);
            toast({
              title: "Traitement en cours...",
              description: "Récupération de la question secrète",
              variant: "playful",
              size: "playful",
              animation: "pulse",
              duration: 3000,
            });
            await handlePasswordReset(validatedData);
          } catch (error) {
            if (error instanceof z.ZodError) {
              const formattedErrors = {};
              error.errors.forEach((err) => {
                if (err.path.length > 0) {
                  formattedErrors[err.path[0]] = err.message;
                }
              });
              setErrors(formattedErrors);
            } else {
              console.error("Erreur de validation email:", error);
            }
          }
          break;

        case 2:
          try {
            const validatedData = GetSecretAnswerSchema.parse({
              secretAnswer,
            });
            toast({
              title: "Traitement en cours...",
              description: "Vérification de la réponse",
              variant: "playful",
              size: "playful",
              animation: "pulse",
              duration: 3000,
            });
            await handlePasswordReset({
              secretAnswer: validatedData.secretAnswer,
            });
          } catch (error) {
            if (error instanceof z.ZodError) {
              const formattedErrors = {};
              error.errors.forEach((err) => {
                if (err.path.length > 0) {
                  formattedErrors[err.path[0]] = err.message;
                }
              });
              setErrors(formattedErrors);
            } else {
              console.error("Erreur de validation email:", error);
            }
          }
          break;

        case 3:
          try {
            const validatedData = ResetPasswordSchema.parse({
              newPassword,
            });
            toast({
              title: "Traitement en cours...",
              description: "Réinitialisation du mot de passe",
              variant: "playful",
              size: "playful",
              animation: "pulse",
              duration: 3000,
            });
            await handlePasswordReset({
              newPassword: validatedData.newPassword,
            });
          } catch (error) {
            if (error instanceof z.ZodError) {
              const formattedErrors = {};
              error.errors.forEach((err) => {
                if (err.path.length > 0) {
                  formattedErrors[err.path[0]] = err.message;
                }
              });
              setErrors(formattedErrors);
            } else {
              console.error("Erreur de validation mot de passe:", error);
            }
          }
          break;

        default:
          console.error("Étape inconnue:", steps);
      }
    } catch (error) {
      console.error("Erreur générale:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    switch (steps) {
      case 1:
        try {
          setFormData({
            ...formData,
            [name]: value,
          });
          if (errors[name]) {
            if (name === "email") {
              GetEmailSchema.shape.email.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            }
          }
        } catch (error) {
          // Garder l'erreur existante
        }
        break;

      case 2:
        try {
          setSecretAnswer(value);
          if (errors[name]) {
            GetSecretAnswerSchema.shape.secretAnswer.parse(value);
            setErrors((prev) => ({
              ...prev,
              [name]: null,
            }));
          }
        } catch (error) {
          // Garder l'erreur existante
        }
        break;

      case 3:
        try {
          setNewPassword(value);
          if (errors[name]) {
            ResetPasswordSchema.shape.newPassword.parse(value);
            setErrors((prev) => ({
              ...prev,
              [name]: null,
            }));
          }
        } catch (error) {
          // Garder l'erreur existante
        }
        break;

      default:
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Reset Header */}
      <motion.div
        className="text-center mb-2"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Animated Icon Container */}
        <motion.div
          className="relative mb-2 flex justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
            type: "spring",
            stiffness: 200,
          }}
        >
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse scale-110"></div>

            {/* Main Icon Container */}
            <motion.div
              className="relative bg-gradient-to-br from-purple-400 via-pink-400 to-purple-500 p-4 rounded-full shadow-2xl border-4 border-white/20"
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Key className="w-8 h-8 text-white" fill="currentColor" />
            </motion.div>

            {/* Floating Sparkles */}
            <motion.div
              className="absolute -top-2 -right-2 bg-blue-300 rounded-full p-1"
              animate={{
                y: [-5, -10, -5],
                rotate: [0, 180, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
            </motion.div>

            <motion.div
              className="absolute -bottom-1 -left-2 bg-purple-400 rounded-full p-1"
              animate={{
                y: [-3, -8, -3],
                rotate: [0, -180, -360],
                scale: [1, 0.7, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Star className="w-3 h-3 text-purple-600" fill="currentColor" />
            </motion.div>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h2
          className="w-[80%] mx-auto gap-x-4 text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-purple-700 bg-clip-text text-transparent mb-3"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Réinitialisation du mot de passe
          <motion.span
            className="inline-block ml-2"
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 2 }}
          >
            👋
          </motion.span>
        </motion.h2>

        {/* Subtitle with Icons */}
        <motion.div
          className="flex items-center justify-center gap-2 text-gray-600 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Key className="w-5 h-5 text-pink-400" />
          <p className="text-lg font-medium">
            {steps === 1
              ? "Etape 1 : Entrer votre adresse e-mail"
              : steps === 2
              ? "Étape 2 : donner votre réponse secrète"
              : "Étape 3 : Updater le nouveau mot de passe"}
          </p>
          <Key className="w-5 h-5 text-purple-400" />
        </motion.div>
      </motion.div>

      {/* Reset Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email field */}
        {steps === 1 ? (
          <div>
            <label className=" flex flex-row items-center text-base tracking-wider font-semibold text-purple-700 mb-2">
              Email Address <Mail className="w-5 h-5 ml-2 text-purple-500" />
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-300 bg-white/70 focus:outline-none ${
                errors.email
                  ? "border-red-400 focus:border-red-500"
                  : "border-purple-200 focus:border-purple-400"
              }`}
              placeholder="exemple@gmail.com"
              required
            />
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1 font-medium"
              >
                {errors.email}
              </motion.p>
            )}
          </div>
        ) : steps === 2 ? (
          <div>
            <div className="mb-3 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-400">
              <p className="text-purple-800 font-medium">Question secrète :</p>
              <p className="text-purple-700 italic tracking-wide">
                {secretQuestion.label ||
                  "Veuillez entrer votre adresse e-mail pour récupérer la question secrète."}
              </p>
            </div>
            <label className="flex flex-row items-center text-base tracking-wider font-semibold text-purple-700 mb-2">
              Réponse secrète
              <Star className="w-5 h-5 ml-2 text-purple-500" />
            </label>
            <input
              type="text"
              name="secretAnswer"
              value={secretAnswer || ""}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-300 bg-white/70 focus:outline-none ${
                errors.secretAnswer
                  ? "border-red-400 focus:border-red-500"
                  : "border-purple-200 focus:border-purple-400"
              }`}
              placeholder="Votre réponse secrète"
              required
            />
            {errors.secretAnswer && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1 font-medium"
              >
                {errors.secretAnswer}
              </motion.p>
            )}
          </div>
        ) : (
          <div>
            <label className="flex flex-row items-center text-base tracking-wider font-semibold text-purple-700 mb-2">
              Nouveau mot de passe
              <Key className="w-5 h-5 ml-2 text-purple-500" />
            </label>
            <input
              type="text"
              name="newPassword"
              value={newPassword || ""}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-300 bg-white/70 focus:outline-none ${
                errors.newPassword
                  ? "border-red-400 focus:border-red-500"
                  : "border-purple-200 focus:border-purple-400"
              }`}
              placeholder="Nouveau mot de passe"
              required
            />
            {errors.newPassword && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1 font-medium"
              >
                {errors.newPassword}
              </motion.p>
            )}
          </div>
        )}

        {/* Submit Button */}
        <div className="w-full flex justify-center">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            initial={{ scale: 0.9 }}
            animate={{
              scale: isSubmitting ? 1 : [0.95, 1, 1.05, 1, 0.95],
            }}
            transition={{
              duration: isSubmitting ? 0.2 : 8,
              delay: 0.5,
              repeat: isSubmitting ? 0 : Infinity,
            }}
            className={`w-[70%] mx-auto tracking-widest text-xl font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 hover:from-purple-500 hover:via-fuchsia-500 hover:to-pink-500 text-white"
            }`}
          >
            {isSubmitting
              ? "process en cours..."
              : steps === 1
              ? "passons à la question secrète"
              : steps === 2
              ? "réinitialisation"
              : "connectez-vous"}
          </motion.button>
        </div>
      </form>

      {/* Toggle to Register */}
      <div className="mt-6 text-center w-full flex flex-row justify-between gap-x-8">
        <p className="text-gray-800 text-lg tracking-wider">
          Vous n'avez pas de compte ?
        </p>
        <a
          href="/auth"
          className="text-purple-600 hover:text-purple-800 tracking-wider font-bold transition-colors duration-300 transform hover:scale-110"
        >
          Créer un compte
        </a>
      </div>
    </motion.div>
  );
};
