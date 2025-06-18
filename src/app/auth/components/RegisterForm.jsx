import React, { useState } from "react";
import { motion } from "framer-motion";
export const RegisterFormNursery = ({ toggleForm }) => {
  const [formData, setFormData] = useState({
    name: "",
    familyName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    gender: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Handle registration logic here

    // await registerNursery(formData);
    console.log("Register submitted:", formData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Register Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Join Our Family
        </h2>
        <p className="text-gray-600">
          Créez votre compte de gestion de pépinière
        </p>
      </div>

      {/* Register Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Name field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Prénom
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Enter your first name"
            required
          />
        </div>

        {/* Family Name field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nom de famille
          </label>
          <input
            type="text"
            name="familyName"
            value={formData.familyName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Enter your family name"
            required
          />
        </div>

        {/* Email field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Adresse e-mail
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Entrez votre adresse e-mail"
            required
          />
        </div>

        {/* Password field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Mot de passe
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Entrez votre mot de passe"
            required
          />
        </div>

        {/* Confirm Password field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Confirmer le mot de passe
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-yellow-200 focus:border-yellow-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Confirmez votre mot de passe"
            required
          />
        </div>

        {/* Phone field (optional) */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Numéro de téléphone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Entrez votre numéro de téléphone"
          />
        </div>

        {/* Address field */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Adresse
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-green-200 focus:border-green-400 focus:outline-none transition-colors duration-300 bg-white/70"
            placeholder="Entrez votre adresse"
            required
          />
        </div>

        {/* Gender select */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Genre
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-yellow-200 focus:border-yellow-400 focus:outline-none transition-colors duration-300 bg-white/70"
            required
          >
            <option value="" disabled>
              Sélectionnez votre genre
            </option>
            <option value="H">Homme</option>
            <option value="F">Femme</option>
          </select>
        </div>
      </div>
      {/* Submit Button */}
      <div className="w-full flex justify-center">
        <motion.button
          type="submit"
          onClick={handleSubmit}
          initial={{ scale: 0.9 }}
          animate={{ scale: [0.95, 1, 1.05, 1, 0.95] }}
          transition={{ duration: 8, delay: 0.5, repeat: Infinity }}
          className="w-[80%] mt-4 mx-auto tracking-widest text-xl bg-gradient-to-r from-purple-400 via-green-400 to-yellow-400 hover:from-purple-500 hover:via-green-500 hover:to-yellow-500 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
        >
          Créer un compte
        </motion.button>
      </div>
      {/* Toggle to Login */}
      <div className="mt-8 text-center w-full flex flex-row justify-between gap-x-8">
        <p className="text-gray-600 mb-4">Vous avez déjà un compte?</p>
        <button
          onClick={toggleForm}
          className="text-purple-600 hover:text-purple-800 font-bold text-lg transition-colors duration-300 hover:underline transform hover:scale-105"
        >
          Se connecter
        </button>
      </div>
    </motion.div>
  );
};
