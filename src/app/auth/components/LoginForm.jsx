import { useToast } from "@/components/ui/use-toast";
import config from "@/config/environment";
import { motion } from "framer-motion";
import {
  Baby,
  Eye,
  EyeOff,
  LockIcon,
  Mail,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import Cookies from "js-cookie";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est requis")
    .email("Format d'email invalide")
    .refine((email) => email.endsWith("@gmail.com"), {
      message: "L'email doit se terminer par @gmail.com",
    }),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(
      /[A-Z]/,
      "Le mot de passe doit contenir au moins une lettre majuscule"
    )
    .regex(
      /[a-z]/,
      "Le mot de passe doit contenir au moins une lettre minuscule"
    )
    .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre"),
});

export const LoginFormNursery = ({ toggleForm }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const handleLogin = async (validatedData) => {
    try {
      const response = await fetch(`${config.apiUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: validatedData.email,
          password: validatedData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Connexion réussie !",
          description: "Bienvenue dans votre espace créche",
          variant: "celebration",
          size: "playful",
          animation: "bounce",
          duration: 4000,
        });

        // ajout du token dans les cookies coté frontend
        Cookies.set("authToken", data.token, {
          secure: true,
          sameSite: "none",
          expires: 60 * 60,
          path: "/",
        });

        router.push("/dashboard");
      } else {
        toast({
          title: "Oups, petit problème !",
          description: "Vérifiez vos identifiants et réessayez",
          variant: "error",
          animation: "pulse",
          size: "playful",
          duration: 5000,
        });
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Erreur de connexion:", error);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    toast({
      title: "Connexion en cours...",
      description: "Un petit moment, nous préparons votre espace de travail !",
      variant: "playful",
      size: "playful",
      animation: "pulse",
      duration: 3000,
    });

    try {
      const validatedData = loginSchema.parse(formData);
      await handleLogin(validatedData);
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
        console.error("Erreur de connexion:", error);
      }
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      try {
        if (name === "email") {
          loginSchema.shape.email.parse(value);
        } else if (name === "password") {
          loginSchema.shape.password.parse(value);
        }

        setErrors((prev) => ({
          ...prev,
          [name]: null,
        }));
      } catch (error) {
        // Garder l'erreur existante
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Login Header */}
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
              <User className="size-8 text-white" fill="currentColor" />
            </motion.div>

            {/* Floating Sparkles */}
            <motion.div
              className="absolute -top-2 -left-2 bg-blue-300 rounded-full p-1"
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
              className="absolute -bottom-1 -right-2 bg-fuchsia-300 rounded-full p-1"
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
              <Star className="w-3 h-3 text-fuchsia-600" fill="currentColor" />
            </motion.div>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h2
          className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-purple-700 bg-clip-text text-transparent mb-3"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Content de te revoir !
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
          <Baby className="w-5 h-5 text-pink-400" />
          <p className="text-lg font-medium">
            Connectez-vous à votre tableau de bord de créche
          </p>
          <Baby className="w-5 h-5 text-purple-400" />
        </motion.div>
      </motion.div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email field */}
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

        {/* Password field */}
        <div>
          <label className="flex flex-row items-center text-base tracking-wider font-semibold text-purple-700 mb-2">
            Password <LockIcon className="w-5 h-5 ml-2 text-purple-500" />
          </label>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={` w-full px-4 py-3 rounded-xl border-2 transition-colors duration-300 bg-white/70 focus:outline-none ${
                errors.password
                  ? "border-red-400 focus:border-red-500"
                  : "border-green-200 focus:border-green-400"
              }`}
              placeholder="Min. 8 caractères, 1 majuscule, 1 chiffre"
              required
            />
            {showPassword ? (
              <button
                type="button"
                onClick={() => setShowPassword(false)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 hover:text-green-700 transition-colors duration-300 hover:cursor-pointer"
              >
                <EyeOff />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowPassword(true)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 hover:text-green-700 transition-colors duration-300 hover:cursor-pointer"
              >
                <Eye />
              </button>
            )}
          </div>
          {errors.password && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm mt-1 font-medium"
            >
              {errors.password}
            </motion.p>
          )}
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <a
            href="/auth/reset"
            className="hover:cursor-pointer text-base text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300"
          >
            Mot de passe oublié?
          </a>
        </div>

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
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </motion.button>
        </div>
      </form>

      {/* Toggle to Register */}
      <div className="mt-6 text-center w-full flex flex-row justify-between gap-x-8">
        <p className="text-gray-800 text-lg tracking-wider">
          Vous n'avez pas de compte ?
        </p>
        <button
          onClick={toggleForm}
          className="text-purple-600 hover:text-purple-800 tracking-wider font-bold transition-colors duration-300 transform hover:scale-110"
        >
          S'inscrire
        </button>
      </div>
    </motion.div>
  );
};
