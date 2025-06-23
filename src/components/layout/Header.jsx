"use client";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Bell,
  Heart,
  LogOut,
  Moon,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";

const NurseryHeader = () => {
  const [notifications] = useState(3);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const { user } = useUser();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative ${
        isDarkMode ? "bg-[#1a1f37]" : "bg-white/80"
      } backdrop-blur-xl shadow-lg border-b-2 border-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 px-4 md:px-6 py-4 sticky top-0 z-50 transition-all duration-300`}
    >
      <div className="relative flex items-center justify-between">
        {/* Logo et Titre */}
        <div className="flex items-center space-x-3">
          {/* Logo avec animation */}
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative">
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-purple-400 via-pink-400 to-yellow-400 rounded-full flex items-center justify-center shadow-lg"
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
                <Baby className="w-6 h-6 text-white" />
              </motion.div>

              {/* Floating heart */}
              <motion.div
                className="absolute -top-1 -right-1 text-pink-400"
                animate={{
                  scale: [0.8, 1.2, 0.8],
                  rotate: [0, 15, -15, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart className="w-4 h-4" fill="currentColor" />
              </motion.div>
            </div>

            <div className="hidden sm:block">
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-purple-700 bg-clip-text text-transparent">
                Tableau de bord
              </h1>
            </div>
          </motion.div>
        </div>

        {/* Actions Droite */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Horloge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block text-right bg-gradient-to-r from-purple-50 to-pink-50 px-3 py-2 rounded-xl"
          >
            <p className="text-sm font-bold text-purple-700">
              {currentTime.toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p className="text-xs text-gray-600">
              {currentTime.toLocaleDateString("fr-FR", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>
          </motion.div>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-gradient-to-r from-yellow-100 to-orange-100 hover:from-yellow-200 hover:to-orange-200 transition-all duration-300 shadow-sm"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-orange-600" />
            ) : (
              <Moon className="w-5 h-5 text-purple-600" />
            )}
          </motion.button>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 rounded-xl bg-gradient-to-r from-pink-100 to-purple-100 hover:from-pink-200 hover:to-purple-200 transition-all duration-300 shadow-sm"
          >
            <Bell className="w-5 h-5 text-purple-600" />
            {notifications > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold shadow-lg"
              >
                {notifications}
              </motion.span>
            )}
          </motion.button>

          {/* Profile Menu */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleProfileMenu}
              className="flex items-center justify-center space-x-2 md:space-x-3 p-2 rounded-xl bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 transition-all duration-300 shadow-sm"
            >
              <div className="size-8 md:size-12 rounded-full flex items-center justify-center shadow-md">
                {user && user.profile_picture ? (
                  <img
                    src={user.profile_picture}
                    alt="Avatar"
                    className="size-8 md:size-12 rounded-full object-cover border border-purple-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
                  />
                ) : (
                  <User className="size-8 md:w-5 md:h-5 text-white" />
                )}
              </div>
              <div className="hidden md:block text-left tracking-wider">
                <p className="font-medium text-purple-700 text-sm">
                  {user ? String(user.name).toLowerCase() : "utilisateur"}
                </p>
                <p className="text-xs text-gray-600">
                  {user ? String(user.role).replace("_", " ") : "PARENT"}
                </p>
              </div>
            </motion.button>

            {/* Profile Dropdown */}
            <AnimatePresence>
              {isProfileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-64 bg-white/90 backdrop-blur-xl rounded-xl shadow-xl border border-purple-100 py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-purple-100">
                    <p className="font-medium text-purple-700">
                      {user
                        ? String(user.familyName).toLowerCase() +
                          " " +
                          String(user.name).toLowerCase()
                        : "Marie Dupont"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {user
                        ? String(user.email).toLowerCase()
                        : "marie@creche.fr"}
                    </p>
                  </div>
                  <button className="w-full px-4 py-2 text-left hover:bg-purple-50 transition-colors flex items-center space-x-2">
                    <Settings className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-purple-700">Paramètres</span>
                  </button>
                  <button className="w-full px-4 py-2 text-left hover:bg-red-50 transition-colors flex items-center space-x-2">
                    <LogOut className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-red-700">Déconnexion</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-4 z-40 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-purple-100 overflow-hidden"
          >
            <nav className="py-4">
              <div className="px-6 py-3 border-t border-purple-100 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-700">
                    Mode sombre
                  </span>
                  <button
                    onClick={toggleTheme}
                    className="p-1 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 transition-all duration-300"
                  >
                    {isDarkMode ? (
                      <Sun className="w-4 h-4 text-orange-600" />
                    ) : (
                      <Moon className="w-4 h-4 text-purple-600" />
                    )}
                  </button>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close menus */}
      {(isMobileMenuOpen || isProfileMenuOpen) && (
        <div
          className="fixed inset-0"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsProfileMenuOpen(false);
          }}
        />
      )}
    </motion.header>
  );
};

export default NurseryHeader;
