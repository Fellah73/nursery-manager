import React, { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { set } from "date-fns";

// Schéma de validation Zod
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

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (validatedData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:3001/auth/login", {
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
        console.log("Connexion réussie:", data);
      //  window.location.href = "/dashboard"; 
      } else {
        console.error("Erreur de connexion:", data);
      }
    } catch (error) {
      console.error("Erreur de connexion:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      // Validation avec Zod
      const validatedData = loginSchema.parse(formData);

      await handleLogin(validatedData);

      // Simulation d'une requête
      // await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Formatage des erreurs Zod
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
    } finally {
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
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Content de te revoir!
        </h2>
        <p className="text-gray-600">
          Connectez-vous à votre tableau de bord de pépinière
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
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
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-300 bg-white/70 focus:outline-none ${
              errors.password
                ? "border-red-400 focus:border-red-500"
                : "border-green-200 focus:border-green-400"
            }`}
            placeholder="Min. 8 caractères, 1 majuscule, 1 chiffre"
            required
          />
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
          <button
            type="button"
            className="text-sm text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300"
          >
            Mot de passe oublié?
          </button>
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
            className={`w-[80%] mx-auto tracking-widest text-xl font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-400 via-green-400 to-yellow-400 hover:from-purple-500 hover:via-green-500 hover:to-yellow-500 text-white"
            }`}
          >
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </motion.button>
        </div>
      </form>

      {/* Toggle to Register */}
      <div className="mt-8 text-center w-full flex flex-row justify-between gap-x-8">
        <p className="text-gray-600">Vous n'avez pas de compte?</p>
        <button
          onClick={toggleForm}
          className="text-purple-600 hover:text-purple-800 font-bold transition-colors duration-300 hover:underline transform hover:scale-105"
        >
          S'inscrire
        </button>
      </div>
    </motion.div>
  );
};
