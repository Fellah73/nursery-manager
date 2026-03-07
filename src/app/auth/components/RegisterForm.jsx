import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import config from "@/config/environment";
import { useEdgeStore } from "@/lib/edgestore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Eye,
  EyeOff,
  Images,
  Key,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MousePointerSquareDashed,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  User,
  UserRoundPlus,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import Dropzone from "react-dropzone";
import { z } from "zod";
import Cookies from "js-cookie";

export const RegisterFormNursery = ({ toggleForm }) => {
  // Router hook
  const router = useRouter();
  // Schema definitions
  const essentielsInfosSchema = z
    .object({
      name: z
        .string()
        .min(5, "min. 5 caractères")
        .regex(/^[A-Z][a-zA-Z]*$/, "commence par majuscule"),
      familyName: z
        .string()
        .min(4, "min. 4 caractères")
        .regex(/^[A-Z][a-zA-Z]*$/, "commence par majuscule"),
      email: z
        .string()
        .min(1, "L'email est requis")
        .email("Format d'email invalide")
        .refine((email) => email.endsWith("@gmail.com"), {
          message: "L'email doit se terminer par @gmail.com",
        }),
      password: z
        .string()
        .min(8, "Le mot de passe doit comporter au moins 8 caractères")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
          "majuscule ,minuscule et chiffre"
        ),
      confirmPassword: z.string().min(8, "requis"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "retapez le mot de passe",
      path: ["confirmPassword"],
    });

  const optionnelInfosSchema = z.object({
    phone: z
      .string()
      .length(10, "Le numéro doit contenir exactement 10 chiffres")
      .regex(
        /^(05|06|07)\d{8}$/,
        "commencer par 05, 06 ou 07 et 10 chiffres exact"
      )
      .optional(),
    address: z
      .string()
      .min(5, "L'adresse doit contenir au moins 5 caractères")
      .max(20, "L'adresse ne doit pas dépasser 20 caractères")
      .optional(),
    genre: z.enum(["H", "F"], "Le genre doit être H ou F"),
  });

  const { edgestore } = useEdgeStore();

  // useState hooks
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [steps, setSteps] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    familyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [optionnelInfos, setOptionnelInfos] = useState({
    phone: "",
    address: "",
    genre: "",
  });

  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  const [secretQuestion, setSecretQuestion] = useState("");
  const [selectedSecretQuestion, setSelectedSecretQuestion] = useState("");
  const [secretAnswer, setSecretAnswer] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  // useEffect hooks
  useEffect(() => {
    if (steps !== 3) return;
    getSecretQuestion();
  }, [steps]);

  useEffect(() => {
    if (steps !== 5) return;

    handleRegister();

    setTimeout(() => {
      handleSecretAnswerSubmit();
    }, 5000);
  }, [steps]);

  useEffect(() => {
    if (!isRegistered) return;
    setTimeout(() => {
      router.push("/dashboard");
    }, 9000);
  }, [isRegistered]);

  // Functions
  const getSecretQuestion = async () => {
    try {
      const response = await fetch(`${config.apiUrl}/auth/secret-question`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(
          data.message ||
            "Erreur lors de la récupération de la question secrète"
        );
      } else {
        setSecretQuestion(data.question);
      }
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const onDropRejected = (rejectedFiles) => {
    const file = rejectedFiles[0];
    setIsDragOver(false);
    toast({
      title: `${file.file.type} n'est pas supporté.`,
      description: "Seuls PNG, JPG, JPEG et WEBP sont supportés.",
      variant: "destructive",
    });
  };

  const startUploadImageToCloud = async (file) => {
    try {
      const res = await edgestore.publicFiles.upload({
        file,
        input: { type: "post" },
        onProgressChange(progress) {
          setTimeout(() => {
            setUploadProgress(progress);
          }, 200);
        },
      });

      if (res) {
        return res.url;
      }
    } catch (error) {
      console.error("Erreur lors du téléchargement de l'image:", error);
      toast({
        title: "Erreur de téléchargement",
        description:
          "Une erreur s'est produite lors du téléchargement de l'image.",
        variant: "warning",
      });
    }
  };

  const onDropAccepted = async (acceptedFiles) => {
    if (acceptedFiles) {
      setIsUploading(true);
      const uploadedUrl = await startUploadImageToCloud(acceptedFiles[0]);
      setUploadedImageUrl(uploadedUrl);
      setTimeout(() => {
        setIsUploading(false);
      }, 2000);
      // setSteps(5);
    }

    setIsDragOver(false);
  };

  const handleRegister = async () => {
    try {
      const response = await fetch(`${config.apiUrl}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name,
          familyName: formData.familyName,
          email: formData.email,
          password: formData.password,
          phone: Number(optionnelInfos.phone) || 0,
          address: optionnelInfos.address || "",
          gender: optionnelInfos.genre || "H",
          profile_picture: uploadedImageUrl,
        }),
      });

      const data = await response.json();
      if (!data.success) {
        toast({
          title: "Erreur d'inscription",
          description:
            data.message || "Une erreur s'est produite lors de l'inscription.",
          variant: "warning",
        });
        setSteps(1);
      } else {
        Cookies.set("nextAuthToken", data.token, {
          secure: true,
          sameSite: "none",
          expires: 0.041, // 1 heure
          path: "/",
        });
      }
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error.message);
    }
  };

  const handleSecretAnswerSubmit = async () => {
    try {
      const response = await fetch(`${config.apiUrl}/auth/add-answer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: formData.email,
          question_id: selectedSecretQuestion,
          answer: secretAnswer,
        }),
      });

      const data = await response.json();
      if (!data.success) {
        toast({
          title: "Erreur lors de la soumission de la question secrète",
          description:
            data.message || "Une erreur s'est produite lors de la soumission.",
          variant: "warning",
        });
      } else {
        setIsRegistered(true);
      }
    } catch (error) {
      console.error(
        "Erreur lors de la soumission de la question secrète:",
        error
      );
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      switch (steps) {
        case 1:
          try {
            essentielsInfosSchema.parse(formData);
            setSteps(2);
          } catch (error) {
            if (error instanceof z.ZodError) {
              const formattedErrors = {};
              error.errors.forEach((err) => {
                if (err.path.length > 0) {
                  formattedErrors[err.path[0]] = err.message;
                }
              });
              setErrors(formattedErrors);
              setIsSubmitting(false);
            } else {
              console.error("Erreur de validation mot de passe:", error);
            }
          }
          break;

        case 2:
          try {
            optionnelInfosSchema.parse(optionnelInfos);
            setSteps(3);
          } catch (error) {
            if (error instanceof z.ZodError) {
              const formattedErrors = {};
              error.errors.forEach((err) => {
                if (err.path.length > 0) {
                  formattedErrors[err.path[0]] = err.message;
                }
              });
              setErrors(formattedErrors);
              setIsSubmitting(false);
            } else {
              console.error(
                "Erreur de validation des infos optionnelles:",
                error
              );
            }
          }
          break;
        case 3:
          if (!selectedSecretQuestion) {
            setErrors((prev) => ({
              ...prev,
              secretQuestion: "Une question secrète est requise.",
            }));
          } else if (!secretAnswer) {
            setErrors((prev) => ({
              ...prev,
              secretAnswer: "La réponse à la question secrète est requise.",
            }));
          } else {
            setSteps(4);
          }
          break;

        case 5:
          try {
          } catch (error) {
            console.error(
              "Erreur lors de la soumission de la question secrète:",
              error
            );
          }

          // redirecting /dashboard
          break;
      }
    } catch (error) {
      console.error("Erreur globale:", error);
      setIsSubmitting(false);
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
              essentielsInfosSchema.shape.email.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "familyName") {
              essentielsInfosSchema.shape.familyName.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "name") {
              essentielsInfosSchema.shape.name.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "password") {
              essentielsInfosSchema.shape.password.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "confirmPassword") {
              essentielsInfosSchema.shape.confirmPassword.parse(value);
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
          setOptionnelInfos({
            ...optionnelInfos,
            [name]: value,
          });
          if (errors[name]) {
            if (name === "phone") {
              optionnelInfosSchema.shape.phone.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "address") {
              optionnelInfosSchema.shape.address.parse(value);
              setErrors((prev) => ({
                ...prev,
                [name]: null,
              }));
            } else if (name === "genre") {
              optionnelInfosSchema.shape.genre.parse(value);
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

      case 3:
        // Validation de l'image
        break;

      case 4:
        // Validation de la question secrète
        break;

      default:
        // Si l'étape n'est pas reconnue, on ne fait rien
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Register Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Animated Icon Container */}
        <motion.div
          className="relative flex justify-center"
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
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-purple-400 to-pink-400 rounded-full blur-xl opacity-30 animate-pulse scale-110"></div>

            {/* Main Icon Container */}
            <motion.div
              className="relative bg-gradient-to-br from-fuchsia-400 via-purple-400 to-pink-400 p-4 rounded-full shadow-2xl border-4 border-white/20"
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
              <Users className="w-8 h-8 text-white" fill="currentColor" />
            </motion.div>

            {/* Floating Sparkles */}
            <motion.div
              className="absolute -top-2 -right-2 bg-pink-300 rounded-full p-1"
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
              <Sparkles className="w-4 h-4 text-pink-600" />
            </motion.div>

            <motion.div
              className="absolute -bottom-1 -left-2 bg-fuchsia-300 rounded-full p-1"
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
          className="text-4xl font-bold bg-gradient-to-r  from-fuchsia-600 via-purple-500 to-pink-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Création de votre compte
        </motion.h2>

        {/* Subtitle with Icons */}
        <motion.div
          className="mb-2 flex items-center justify-center gap-2 text-gray-600"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <UserRoundPlus className="w-5 h-5 text-pink-400" />
          <p className="text-lg font-medium">
            Créez votre compte dans la crèche
          </p>
          <UserRoundPlus className="w-5 h-5 text-purple-400" />
        </motion.div>

        {/* Step Indicator */}
        <motion.div
          className="mb-6 flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <div className="flex items-center justify-center gap-2 w-full max-w-md">
            {steps < 5 &&
              [1, 2, 3, 4].map((step) => (
                <div key={step} className="flex-1">
                  <div
                    className={`h-2 rounded-full ${
                      steps >= step
                        ? `${
                            step === 1
                              ? "bg-purple-500"
                              : step === 2
                              ? "bg-fuchsia-500"
                              : step === 3
                              ? "bg-pink-500"
                              : "bg-blue-500"
                          }`
                        : "bg-gray-200"
                    }`}
                  ></div>
                </div>
              ))}
          </div>
          <p className="mt-2 text-purple-900 text-base tracking-wide font-medium">
            {steps === 1 && "Étape 1 - Entrez vos infos essentiels"}
            {steps === 2 && "Étape 2 - Entrez des infos optionnels"}
            {steps === 3 && "Étape 3 - Choisissez la question secrète"}
            {steps === 4 && "Étape 4 - Entrez votre image"}
            {steps === 5 && "Étape 5 - Terminé ! Process en cours"}
          </p>
        </motion.div>
      </motion.div>

      {/* Register Form Fields */}
      <form
        onSubmit={handleSubmit}
        className={`space-y-5  ${steps === 2 && "absolute top-72"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps === 1 ? (
            <>
              {/* Name field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-fuchsia-700 mb-2">
                  Prénom <User className="w-5 h-5 ml-2 text-fuchsia-500" />
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.name
                      ? "border-red-400"
                      : "border-fuchsia-200 focus:border-fuchsia-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                  placeholder="Votre prénom"
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name}</p>
                )}
              </motion.div>

              {/* Family Name field */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-purple-700 mb-2">
                  Nom de famille{" "}
                  <User className="w-5 h-5 ml-2 text-purple-500" />
                </label>
                <input
                  type="text"
                  name="familyName"
                  value={formData.familyName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.familyName
                      ? "border-red-400"
                      : "border-purple-200 focus:border-purple-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                  placeholder="Votre nom de famille"
                  required
                />
                {errors.familyName && (
                  <p className="text-red-500 text-sm">{errors.familyName}</p>
                )}
              </motion.div>

              {/* Email field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="row-span-1"
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-pink-700 mb-2">
                  Adresse e-mail <Mail className="w-5 h-5 ml-2 text-pink-500" />
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.email
                      ? "border-red-400"
                      : "border-pink-200 focus:border-pink-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                  placeholder="exemple@gmail.com"
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </motion.div>

              <br />

              {/* Password field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-indigo-700 mb-2">
                  Mot de passe <Lock className="w-5 h-5 ml-2 text-indigo-500" />
                </label>
                <div className="relative w-full">
                  <input
                    type={showPassword.password ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors.password
                        ? "border-red-400"
                        : "border-indigo-200 focus:border-indigo-400"
                    } focus:outline-none transition-colors duration-300 bg-white/70`}
                    placeholder="Min. 8 caractères"
                    required
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => ({
                        ...prev,
                        password: !prev.password,
                      }))
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-500 hover:text-indigo-700 transition-colors duration-300"
                  >
                    {showPassword.password ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password}</p>
                )}
              </motion.div>

              {/* Confirm Password field */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-red-700 mb-2">
                  Confirmer password{" "}
                  <Lock className="w-5 h-5 ml-2 text-red-500" />
                </label>
                <div className="relative w-full">
                  <input
                    type={showPassword.confirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors.confirmPassword
                        ? "border-red-400"
                        : "border-red-200 focus:border-red-400"
                    } focus:outline-none transition-colors duration-300 bg-white/70`}
                    placeholder="Confirmez le"
                    required
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => ({
                        ...prev,
                        confirmPassword: !prev.confirmPassword,
                      }))
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 hover:text-red-700 transition-colors duration-300"
                  >
                    {showPassword.confirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm">
                    {errors.confirmPassword}
                  </p>
                )}
              </motion.div>
            </>
          ) : steps === 2 ? (
            <>
              {/* Phone field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-blue-700 mb-2">
                  Numéro de téléphone{" "}
                  <Phone className="w-5 h-5 ml-2 text-blue-500" />
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={optionnelInfos.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.phone
                      ? "border-red-400"
                      : "border-blue-200 focus:border-blue-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                  placeholder="Votre numéro de téléphone"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm">{errors.phone}</p>
                )}
              </motion.div>

              {/* Address field */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-teal-700 mb-2">
                  Adresse <MapPin className="w-5 h-5 ml-2 text-teal-500" />
                </label>
                <input
                  type="text"
                  name="address"
                  value={optionnelInfos.address}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.address
                      ? "border-red-400"
                      : "border-teal-200 focus:border-teal-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                  placeholder="Votre adresse complète"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm">{errors.address}</p>
                )}
              </motion.div>

              {/* Gender select */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                <label className="flex flex-row items-center text-base tracking-wider font-semibold text-orange-700 mb-2">
                  Genre <Users className="w-5 h-5 ml-2 text-orange-500" />
                </label>
                <select
                  name="genre"
                  value={optionnelInfos.genre}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.genre
                      ? "border-red-400"
                      : "border-orange-200 focus:border-orange-400"
                  } focus:outline-none transition-colors duration-300 bg-white/70`}
                >
                  <option value="" disabled>
                    Sélectionnez votre genre
                  </option>
                  <option value="H">H</option>
                  <option value="F">F</option>
                </select>
                {errors.genre && (
                  <p className="text-red-500 text-sm">{errors.genre}</p>
                )}
              </motion.div>
            </>
          ) : steps === 4 ? (
            // Image Upload Step
            <motion.div
              className="col-span-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <label className="flex flex-row items-center justify-center text-base tracking-wider font-semibold text-pink-700 mb-4">
                <Upload className="w-6 h-6 mr-2 text-pink-500" />
                Ajoutez votre photo de profil
                <Images className="w-6 h-6 ml-2 text-pink-500" />
              </label>

              <div
                className={cn(
                  "relative h-64 w-full rounded-xl bg-pink-50/50 ring-2 ring-inset ring-pink-200/50 p-4 flex flex-col items-center transition-all duration-300",
                  {
                    "ring-pink-400/70 bg-pink-100/70": isDragOver,
                    "ring-green-400/70 bg-green-50/50": uploadedImageUrl,
                  }
                )}
              >
                <div className="relative flex flex-1 flex-col items-center justify-center w-full">
                  <Dropzone
                    onDropAccepted={onDropAccepted}
                    onDropRejected={onDropRejected}
                    accept={{
                      "image/png": [".png"],
                      "image/jpeg": [".jpeg"],
                      "image/jpg": [".jpg"],
                      "image/webp": [".webp"],
                    }}
                    onDragEnter={() => setIsDragOver(true)}
                    onDragLeave={() => setIsDragOver(false)}
                    disabled={isUploading}
                  >
                    {({ getRootProps, getInputProps }) => (
                      <div
                        className="size-full flex-1 flex flex-col items-center justify-center cursor-pointer"
                        {...getRootProps()}
                      >
                        <input {...getInputProps()} />

                        {uploadedImageUrl ? (
                          <motion.div
                            className="flex flex-col gap-y-2 items-center py-4"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="size-30 lg:size-36 rounded-full overflow-hidden border-4 border-green-400 mb-3">
                              <img
                                src={uploadedImageUrl}
                                alt="your profile"
                                className="w-full h-full object-cover text-green-400"
                              />
                            </div>
                            <p className="text-green-600 font-semibold">
                              Photo téléchargée avec succès!
                            </p>
                            <p className="text-sm text-green-500">
                              Cliquez pour changer
                            </p>
                          </motion.div>
                        ) : (
                          <>
                            {isDragOver ? (
                              <MousePointerSquareDashed className="w-7 h-7 text-pink-500 mb-2" />
                            ) : isUploading || isPending ? (
                              <Loader2 className="animate-spin text-pink-500 w-7 h-7 mb-2" />
                            ) : (
                              <Images className="w-7 h-7 text-pink-500 mb-2" />
                            )}

                            <div className="flex flex-col justify-center mb-2 text-sm text-pink-600">
                              {isUploading ? (
                                <div className="flex flex-col items-center">
                                  <p>Uploading ...</p>
                                  <Progress
                                    value={uploadProgress}
                                    className="mt-2 w-40 bg-pink-100"
                                  />
                                </div>
                              ) : isPending ? (
                                <div className="flex flex-col items-center">
                                  <p>Redirecting please wait ...</p>
                                </div>
                              ) : isDragOver ? (
                                <span className="font-semibold">
                                  Drop your image here
                                </span>
                              ) : (
                                <span className="font-semibold">
                                  Click to upload and drag or drop
                                </span>
                              )}
                            </div>

                            {isPending ? null : (
                              <p className="text-sm text-pink-500">
                                WEBP, PNG, JPG, JPEG
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </Dropzone>
                </div>
              </div>
            </motion.div>
          ) : steps === 3 ? (
            // Question secrète Step
            <motion.div
              className="col-span-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <label className="flex flex-row items-center text-base tracking-wider font-semibold text-violet-700 mb-2">
                Question secrète{" "}
                <Lock className="w-5 h-5 ml-2 text-violet-500" />
              </label>

              <div className="relative mb-4">
                <select
                  name="secretQuestion"
                  onChange={(e) => {
                    const selectedId = e.target.value;
                    setSelectedSecretQuestion(selectedId);
                    setFormData({
                      ...formData,
                      secretQuestion: selectedId,
                    });
                  }}
                  value={formData.secretQuestion || ""}
                  className={`w-full px-4 py-3 rounded-xl border-2 border-violet-200 focus:border-violet-400
                     focus:outline-none transition-colors duration-300 bg-white/70 appearance-none`}
                >
                  <option value="" disabled>
                    Sélectionnez une question
                  </option>
                  {secretQuestion &&
                    secretQuestion.map((question, index) => (
                      <option key={index} value={question.id}>
                        {question.label}
                      </option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <ArrowDown className="w-5 h-5 text-violet-500" />
                </div>
              </div>

              <label className="flex flex-row items-center text-base tracking-wider font-semibold text-indigo-700 mb-2">
                Votre réponse <Key className="w-5 h-5 ml-2 text-indigo-500" />
              </label>
              <input
                type="text"
                name="secretAnswer"
                value={secretAnswer}
                onChange={(e) => setSecretAnswer(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.secretAnswer
                    ? "border-red-400"
                    : "border-indigo-200 focus:border-indigo-400"
                } focus:outline-none transition-colors duration-300 bg-white/70`}
                placeholder="Votre réponse à la question secrète"
              />
              {errors.secretAnswer && (
                <p className="text-red-500 text-sm">{errors.secretAnswer}</p>
              )}

              <p className="mt-3 text-sm text-gray-600 italic">
                Cette question sera utilisée pour récupérer votre compte en cas
                d'oubli du mot de passe. Assurez-vous de choisir une réponse
                dont vous vous souviendrez.
              </p>
            </motion.div>
          ) : (
            <motion.div
              className="col-span-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex flex-col items-center space-y-2 py-8 px-2">
                {/* Progress Timeline Container */}
                <div className="w-full max-w-5xl p-6">
                  {/* Progress Bar Principal */}
                  <div className="relative mb-8">
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-pink-500 via-fuchsia-600 to-purple-600 rounded-full shadow-lg"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 10, ease: "easeInOut" }}
                      />
                    </div>

                    {/* Pourcentage animé */}
                    <motion.div
                      className="absolute -top-9 right-0 bg-fuchsia-500 text-white px-3 py-1 mb-1 rounded-full text-base font-bold shadow-lg"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                      >
                        {/* Animation du pourcentage de 0 à 100% */}
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 10 }}
                        >
                          <motion.div
                            animate={{
                              textContent: [0, 25, 50, 75, 100],
                            }}
                            transition={{
                              duration: 10,
                              times: [0, 0.25, 0.5, 0.75, 1],
                            }}
                          >
                            100%
                          </motion.div>
                        </motion.span>
                      </motion.span>
                    </motion.div>
                  </div>

                  {/* Timeline Steps */}
                  <div className="space-y-4">
                    {/* Étape 1: Enregistrement */}
                    <motion.div
                      className="flex items-center space-x-4 p-3 rounded-xl bg-gradient-to-r from-pink-50 to-pink-100 border-l-4 border-pink-400"
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1, duration: 0.6 }}
                    >
                      <motion.div className="flex-shrink-0">
                        <div className="size-10 bg-pink-400 rounded-full flex items-center justify-center">
                          <User className="size-6 text-white" />
                        </div>
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-pink-800">
                          Enregistrement du compte
                        </h3>
                        <p className="text-sm text-pink-600">
                          Création de votre profil utilisateur...
                        </p>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 2.5,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, delay: 2.5 }}
                        >
                          <Check className="size-8 text-pink-800" />
                        </motion.div>
                      </motion.div>
                    </motion.div>

                    {/* Étape 2: Configuration sécurité */}
                    <motion.div
                      className="flex items-center space-x-4 p-3 rounded-xl bg-gradient-to-r from-fuchsia-50 to-fuchsia-100 border-l-4 border-fuchsia-400"
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3, duration: 0.6 }}
                    >
                      <motion.div className="flex-shrink-0">
                        <div className="size-10 bg-fuchsia-400 rounded-full flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: 1,
                            }}
                          >
                            <Lock className="size-6 text-white" />
                          </motion.div>
                        </div>
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-fuchsia-800">
                          Configuration de la sécurité
                        </h3>
                        <p className="text-sm text-fuchsia-600">
                          Enregistrement de votre question secrète...
                        </p>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 5,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, delay: 5 }}
                        >
                          <ShieldCheck className="size-8 text-fuchsia-800" />
                        </motion.div>
                      </motion.div>
                    </motion.div>

                    {/* Étape 3: Finalisation */}
                    <motion.div
                      className="flex items-center space-x-4 p-3 rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 border-l-4 border-purple-400"
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 5.5, duration: 0.6 }}
                    >
                      <motion.div className="flex-shrink-0">
                        <div className="size-10 bg-purple-800 rounded-full flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: 2,
                            }}
                          >
                            <Sparkles className="size-6 text-white" />
                          </motion.div>
                        </div>
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-purple-800">
                          Finalisation du compte
                        </h3>
                        <p className="text-sm text-purple-600">
                          Préparation de votre espace personnel...
                        </p>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 7.5,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, delay: 7.5 }}
                        >
                          <BadgeCheck className="size-8 text-purple-800" />
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {steps !== 5 && (
          <motion.div
            className={`w-[90%] mx-auto grid ${
              steps == 1 || (steps == 4 && uploadedImageUrl)
                ? "grid-cols-2"
                : "grid-cols-3"
            } gap-6`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            {steps !== 1 && (
              <motion.button
                type="button"
                onClick={() => setSteps(steps - 1)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative col-span-1 overflow-hidden rounded-2xl p-[2px]"
              >
                {/* Background principal */}
                <div className="relative bg-gradient-to-r from-slate-600 via-slate-700 to-slate-800 rounded-2xl px-6 py-4 transition-all duration-300 group-hover:from-slate-500 group-hover:via-slate-600 group-hover:to-slate-700">
                  {/* Effet de brillance */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                    animate={{
                      x: ["-200%", "200%"],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 4,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Contenu */}
                  <div className="relative z-10 flex items-center justify-center gap-3 text-white">
                    <motion.div
                      animate={{
                        x: [-2, 2, -2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowLeft className="w-6 h-6" />
                    </motion.div>
                    <span className="font-bold tracking-widest text-lg">
                      Retour
                    </span>
                  </div>
                </div>
              </motion.button>
            )}

            {steps < 4 && (
              <motion.button
                type="submit"
                disabled={isSubmitting}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`${
                  steps !== 1 ? "col-span-1" : "col-span-2"
                } group relative overflow-hidden rounded-2xl p-[2px] transition-all duration-300 ${
                  isSubmitting ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                {/* Bordure animée */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  animate={{
                    background: isSubmitting
                      ? ["linear-gradient(45deg, #6b7280, #9ca3af)"]
                      : [
                          "linear-gradient(45deg, #d946ef, #db2777, #8b5cf6)" /* fuchsia, pink, purple */,
                          "linear-gradient(45deg, #db2777, #8b5cf6, #d946ef)" /* pink, purple, fuchsia */,
                          "linear-gradient(45deg, #8b5cf6, #d946ef, #db2777)" /* purple, fuchsia, pink */,
                        ],
                  }}
                  transition={{
                    duration: isSubmitting ? 0 : 3,
                    repeat: isSubmitting ? 0 : Infinity,
                    ease: "linear",
                  }}
                />

                {/* Background principal */}
                <div
                  className={`relative rounded-2xl px-6 py-4 transition-all duration-300`}
                >
                  {/* Effet de brillance pour bouton actif */}
                  {!isSubmitting && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                      animate={{
                        x: ["-200%", "200%"],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Contenu */}
                  <div className="relative z-10 flex items-center justify-center gap-2 text-white">
                    {isSubmitting ? (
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
                        <span className="font-semibold tracking-widest">
                          process en cours...
                        </span>
                      </>
                    ) : (
                      <span
                        className={`font-semibold tracking-widest ${
                          steps === 1 ? "text-xl" : "text-base"
                        }`}
                      >
                        {steps === 1
                          ? "seconde étape"
                          : steps === 2
                          ? "confirmer infos"
                          : "dernière étape"}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            )}

            {(steps == 2 || (steps == 4 && uploadedImageUrl)) && (
              <motion.button
                type="button"
                onClick={() => setSteps(steps + 1)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative col-span-1 overflow-hidden rounded-2xl p-[2px]"
              >
                {/* Background principal */}
                <div className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-2xl px-6 py-4 transition-all duration-300 group-hover:from-amber-400 group-hover:via-orange-400 group-hover:to-red-400">
                  {/* Effet de brillance */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    animate={{
                      x: ["-200%", "200%"],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 4,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Particules flottantes */}
                  <div className="absolute inset-0">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/40 rounded-full"
                        style={{
                          left: `${25 + i * 25}%`,
                          top: `${35 + i * 15}%`,
                        }}
                        animate={{
                          y: [-8, 8, -8],
                          opacity: [0.4, 0.8, 0.4],
                        }}
                        transition={{
                          duration: 2 + i * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.3,
                        }}
                      />
                    ))}
                  </div>

                  {/* Contenu */}
                  <div className="relative z-10 flex items-center justify-center gap-2 text-white">
                    <motion.span
                      animate={{
                        opacity: [1, 0.7, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="font-bold tracking-widest text-lg"
                    >
                      Next
                    </motion.span>

                    <motion.div
                      animate={{
                        x: [0, 5, 0],
                        rotate: [0, 10, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="size-8 text-white" />
                    </motion.div>
                  </div>
                </div>
              </motion.button>
            )}
          </motion.div>
        )}
      </form>

      {/* Toggle to Login */}
      {steps <= 3 && (
        <motion.div
          className="absolute bottom-4 w-[90%] mx-auto mt-2 text-center  flex flex-row justify-between items-center gap-x-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <p className="text-gray-800 text-lg tracking-wider font-medium">
            Vous avez déjà un compte ?
          </p>
          <motion.button
            onClick={toggleForm}
            className="text-purple-600 hover:text-purple-800 tracking-wider font-bold text-lg transition-colors duration-300 transform hover:scale-110"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            Se connecter
            <motion.span
              className="inline-block ml-1"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};
