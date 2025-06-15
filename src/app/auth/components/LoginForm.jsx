import React, { useState } from "react";
import { motion } from "framer-motion";
export const LoginFormNursery = ({ toggleForm }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();

    // Handle login logic here
    // await loginNursery(formData);
    console.log("Login submitted:", formData);
  };
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <div>
      {/* Login Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Content de te revoir!
        </h2>
        <p className="text-gray-600">
          Connectez-vous à votre tableau de bord de pépinière
        </p>
      </div>

      {/* Login Form Fields */}
      <div className="space-y-5">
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
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Enter your email"
            required
          />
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
            className="w-full px-4 py-3 rounded-xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Enter your password"
            required
          />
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
            onClick={handleSubmit}
            initial={{ scale: 0.9 }}
            animate={{ scale: [0.95, 1, 1.05, 1, 0.95] }}
            transition={{ duration: 8, delay: 0.5, repeat: Infinity }}
            className="w-[80%]  mx-auto tracking-widest text-xl bg-gradient-to-r from-purple-400 via-green-400 to-yellow-400 hover:from-purple-500 hover:via-green-500 hover:to-yellow-500 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Se connecter
          </motion.button>
        </div>
      </div>

      {/* Toggle to Register */}
      <div className="mt-8 text-center w-full flex flex-row  justify-between gap-x-8">
        <p className="text-gray-600">Vous n'avez pas de compte?</p>
        <button
          onClick={toggleForm}
          className="text-purple-600 hover:text-purple-800 font-bold transition-colors duration-300 hover:underline transform hover:scale-105"
        >
          S'inscrire
        </button>
      </div>
    </div>
  );
};
