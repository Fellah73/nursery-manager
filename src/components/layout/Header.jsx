"use client";
import config from "@/config/environment";
import { useSidebar } from "@/contexts/SideBardContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Clock,
  Crown,
  Heart,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  UserCheck,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MdStroller } from "react-icons/md";
import { PiStudentBold } from "react-icons/pi";
import { RiParentFill } from "react-icons/ri";

const NurseryHeader = () => {
  const [notifications] = useState(3);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const { user } = useUser();
  const { theme, toggleTheme } = useTheme();
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const getRoleIcon = (role) => {
    switch (role) {
      case "SUPER_ADMIN":
        return <Crown className="w-4 h-4" fill="currentColor" />;
      case "ADMIN":
        return <Crown className="w-4 h-4" fill="currentColor" />;
      case "TEACHER":
        return <PiStudentBold className="w-4 h-4" fill="currentColor" />;
      case "PARENT":
        return <RiParentFill className="w-4 h-4" fill="currentColor" />;
      default:
        return <UserCheck className="w-4 h-4" fill="currentColor" />;
    }
  };

  const colors = {
    light: {
      title: "bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500",
      bg: "bg-pink-100",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-emerald-700",
      },
      card: "bg-white/90 backdrop-blur-xl",
      button: {
        primary:
          "bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100",
        secondary:
          "bg-gradient-to-r from-gray-100 to-slate-100 hover:from-gray-200 hover:to-slate-200",
      },
      clock: {
        bg: "bg-gradient-to-br from-emerald-50 to-teal-50",
        border: "border-emerald-200",
        time: "text-emerald-800",
        date: "text-emerald-600",
        icon: "text-emerald-500",
      },
      dropdown: {
        bg: "bg-white/95 backdrop-blur-xl",
        border: "border-gray-200",
        hover: "hover:bg-emerald-50/80",
        hoverLogout: "hover:bg-red-50/80",
      },
    },
    dark: {
      title: "bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300",
      bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-emerald-400",
      },
      card: "bg-gray-800/90 backdrop-blur-xl",
      button: {
        primary:
          "bg-gradient-to-r from-emerald-900/50 to-teal-900/50 hover:from-emerald-800/60 hover:to-teal-800/60",
        secondary:
          "bg-gradient-to-r from-gray-700/50 to-slate-700/50 hover:from-gray-600/60 hover:to-slate-600/60",
      },
      clock: {
        bg: "bg-gradient-to-br from-gray-800/80 to-slate-800/80",
        border: "border-gray-600",
        time: "text-emerald-300",
        date: "text-emerald-400",
        icon: "text-emerald-400",
      },
      dropdown: {
        bg: "bg-gray-800/95 backdrop-blur-xl",
        border: "border-gray-600",
        hover: "hover:bg-emerald-900/30",
        hoverLogout: "hover:bg-red-900/30",
      },
    },
  };

  const currentColors = colors[theme];
  const router = useRouter();
  const handleLogoClick = async () => {
    try {
      const response = await fetch(`${config.apiUrl}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const data = await response.json();
      if (data.success) {
        setTimeout(() => {
          router.push("/auth");
        }, 4000);
      } else {
        console.error("Redirection failed ", data.message);
      }
    } catch (error) {
      console.error("Error during redirection:", error);
    }
  };
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`
        ${currentColors.bg} 
        ${currentColors.border}
        backdrop-blur-xl shadow-xl border-b-2 
        px-4 md:pl-2 md:pr-6 py-4
        sticky top-0 z-50 
        transition-all duration-500 ease-in-out
      `}
    >
      <div className="w-full px-8 flex items-center justify-between">
        <div className="flex flex-row items-center space-x-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleSidebar}
            className={`
              p-2 rounded-2xl 
              bg-gradient-to-r from-emerald-400 to-teal-400
              transition-all duration-300 
              shadow-lg hover:shadow-xl
            `}
          >
            <motion.div
              animate={{ rotate: isSidebarOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isSidebarOpen ? (
                <X
                  className={`size-6.5 ${
                    theme === "light" ? "text-white" : "text-gray-900"
                  }`}
                />
              ) : (
                <Menu
                  className={`size-6.5 ${
                    theme === "light" ? "text-white" : "text-gray-900"
                  }`}
                />
              )}
            </motion.div>
          </motion.button>
          {/* Logo & Titre */}
          <motion.div
            className="flex items-center space-x-4"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative group">
              {/* Logo principal avec animations */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                className={`
                w-14 h-14 
                bg-gradient-to-br ${
                  theme === "dark"
                    ? "from-emerald-400 to-teal-400"
                    : "from-emerald-500 via-teal-500 to-cyan-500"
                } 
                rounded-2xl flex items-center justify-center 
                shadow-lg transition-all duration-300
                relative overflow-hidden cursor-pointer
              `}
              >
                <motion.div
                  animate={{ rotate: [0, -30, 0, 30, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <MdStroller
                    style={{ transform: "scaleX(-1)" }}
                    className={`w-7 h-7 ${
                      theme === "dark" ? "text-white" : "text-white"
                    } drop-shadow-sm`}
                  />
                </motion.div>

                {/* Effet de brillance */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent 
                           transform -skew-x-12"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              {/* Coeur flottant */}
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div
                  className={`w-6 h-6 ${
                    theme === "dark"
                      ? "bg-emerald-900 border-white"
                      : "bg-emerald-500"
                  }
                          border rounded-full flex items-center justify-center shadow-md`}
                >
                  <Heart className="w-3 h-3 text-white" fill="currentColor" />
                </div>
              </motion.div>
            </div>

            <motion.div
              className="hidden sm:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.h1
                className={`
                text-2xl md:text-3xl font-bold 
                ${currentColors.title} 
                bg-clip-text text-transparent
                drop-shadow-sm
              `}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Crèche Bienveillante
              </motion.h1>
              <motion.p
                className={`text-base tracking-wider ${currentColors.text.secondary} font-medium`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Tableau de bord
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

        {/* Partie droite */}
        <motion.div
          className="flex items-center space-x-3"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Horloge élégante redesignée */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`
              hidden md:flex items-center space-x-3
              ${currentColors.clock.bg} 
              px-5 py-3 rounded-2xl 
              ${currentColors.clock.border} border-2
              shadow-lg relative overflow-hidden
            `}
          >
            {/* Icône horloge animée */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            >
              <Clock className={`w-6 h-6 ${currentColors.clock.icon}`} />
            </motion.div>

            <div className="flex flex-col">
              <motion.div
                key={currentTime.getSeconds()}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1.2 }}
                transition={{ duration: 4, ease: "easeInOut" }}
                className={`text-xl font-bold ${currentColors.clock.time} tabular-nums tracking-wide`}
              >
                {currentTime.toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </motion.div>
              <div
                className={`text-sm ${currentColors.clock.date} font-medium tracking-wide`}
              >
                {currentTime.toLocaleDateString("fr-FR", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </div>
            </div>

            {/* Particules flottantes */}
            <motion.div
              className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0,
              }}
            />
            <motion.div
              className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-teal-400 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 1,
              }}
            />
          </motion.div>

          {/* Toggle thème */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className={`
              p-3 rounded-2xl 
              ${currentColors.button.secondary}
              transition-all duration-300 
              shadow-lg hover:shadow-xl
            `}
          >
            <motion.div
              animate={{ rotate: theme === "dark" ? 0 : -180 }}
              transition={{ duration: 0.5 }}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-purple-600" />
              )}
            </motion.div>
          </motion.button>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              relative p-3 rounded-2xl 
              ${currentColors.button.primary}
              transition-all duration-300 
              shadow-lg hover:shadow-xl
            `}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Bell className="w-5 h-5 text-emerald-600" />
            </motion.div>
            {notifications > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-6 h-6 
                          bg-gradient-to-r from-pink-500 to-red-500 
                          rounded-full flex items-center justify-center
                          text-xs text-white font-bold shadow-lg"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  {notifications}
                </motion.span>
              </motion.div>
            )}
          </motion.button>

          {/* Profil utilisateur */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleProfileMenu}
              className={`
                hidden md:grid md:grid-cols-3 items-center space-x-3 
                ${currentColors.card}
                w-48 h-18 rounded-2xl 
                ${currentColors.border} border-2
                transition-all duration-300 
                shadow-lg hover:shadow-xl
              `}
            >
              <motion.div
                whileHover={{ rotate: 5 }}
                className="col-span-1 size-10 md:size-16 rounded-xl overflow-hidden 
                          bg-gradient-to-br from-emerald-400 to-teal-400 
                          flex items-center justify-center shadow-inner"
              >
                {user?.profile_picture ? (
                  <img
                    src={user.profile_picture}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-5 h-5 text-white" />
                )}
              </motion.div>
              <div className="md:col-span-2 flex flex-col justify-center items-center gap-y-1">
                <div
                  className={`text-base tracking-wider font-semibold ${currentColors.text.primary}`}
                >
                  {user?.name || "Utilisateur"}
                </div>
                <div
                  className={`flex items-center gap-2 text-sm ${currentColors.text.accent}`}
                >
                  {getRoleIcon(user?.role)}
                  <span className="tracking-wider">
                    {user?.role?.replace("_", " ") || "PARENT"}
                  </span>
                </div>
              </div>
            </motion.button>

            {/* Menu déroulant profil */}
            <AnimatePresence>
              {isProfileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className={`
                    absolute right-0 mt-2 w-72 
                    ${currentColors.dropdown.bg}
                    rounded-2xl shadow-2xl 
                    ${currentColors.dropdown.border} border-2
                    py-2 z-50 overflow-hidden
                  `}
                >
                  <div className="relative">
                    {/* Bouton de fermeture */}
                    {/* Close button */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={toggleProfileMenu}
                      className={`
                        absolute top-2 right-2 p-1.5 rounded-full
                        ${theme === "dark" ? "bg-white" : "bg-gray-800/95"}
                        transition-all duration-200
                        z-10
                      `}
                    >
                      <X
                        className={`size-6 ${
                          theme === "dark" ? "text-gray-800/95" : "text-white"
                        }`}
                      />
                    </motion.button>
                    <motion.div
                      className={`px-4 py-3 ${currentColors.border} border-b`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getRoleIcon(user?.role)}
                          <div
                            className={`font-semibold ${currentColors.text.primary}`}
                          >
                            {user
                              ? `${user.familyName} ${user.name}`
                              : "Marie Dupont"}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`text-sm ${currentColors.text.secondary} mt-1`}
                      >
                        {user?.email || "marie@creche.fr"}
                      </div>
                    </motion.div>

                    <motion.a
                      href="/dashboard/profile"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      whileHover={{ x: 5 }}
                      className={`
                      w-full px-4 py-3 text-left 
                      ${currentColors.dropdown.hover}
                      transition-all duration-200 flex items-center space-x-3
                      ${currentColors.text.primary}
                    `}
                    >
                      <User
                        className={`size-6 ${
                          theme == "dark" ? "text-white" : "text-black"
                        }`}
                      />
                      <span>Profile</span>
                    </motion.a>

                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      whileHover={{ x: 5 }}
                      onClick={async () => {
                        await handleLogoClick();
                      }}
                      className={`
                      w-full px-4 py-3 text-left 
                      ${currentColors.dropdown.hoverLogout}
                     hover:cursor-pointer  transition-all duration-200 flex items-center space-x-3
                      text-red-600
                    `}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Déconnexion</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Overlay pour fermer les menus */}
      <AnimatePresence>
        {(isMobileMenuOpen || isProfileMenuOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed backdrop-blur-sm z-40"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsProfileMenuOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default NurseryHeader;
