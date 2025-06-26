"use client";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import {
    Activity,
    AlertTriangle,
    Baby,
    Calendar,
    Heart,
    Mail,
    Star,
    UserCheck,
    Users
} from "lucide-react";
import { useState } from "react";

const DashboardOverview = () => {
  const { theme, toggleTheme } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Données simulées
  const dashboardData = {
    children: {
      total: 85,
      boys: 42,
      girls: 43,
      ageGroups: [
        { label: "0-12 mois", count: 18, color: "from-pink-400 to-rose-400" },
        {
          label: "12-24 mois",
          count: 25,
          color: "from-purple-400 to-violet-400",
        },
        { label: "2-3 ans", count: 28, color: "from-blue-400 to-cyan-400" },
        { label: "3+ ans", count: 14, color: "from-green-400 to-emerald-400" },
      ],
    },
    staff: {
      total: 16,
      roles: [
        { label: "Éducateurs", count: 8, icon: UserCheck },
        { label: "Auxiliaires", count: 4, icon: Heart },
        { label: "Direction", count: 2, icon: Star },
        { label: "Support", count: 2, icon: Users },
      ],
    },
    operations: {
      occupancy: { current: 78, total: 85, percentage: 92 },
      alerts: [
        {
          type: "warning",
          message: "Ratio faible en section bébés",
          priority: "medium",
        },
        {
          type: "info",
          message: "3 enfants avec allergies sévères présents",
          priority: "high",
        },
      ],
      nextEvent: {
        title: "Réunion parents",
        date: "2025-06-28",
        time: "18:00",
      },
      unreadMessages: 7,
    },
  };

  const colors = {
    light: {
      bg: "bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50",
      cardBg: "bg-white/90 backdrop-blur-xl",
      border: "border-gray-200",
      text: {
        primary: "text-gray-800",
        secondary: "text-gray-600",
        accent: "text-purple-700",
      },
      shadow: "shadow-lg hover:shadow-xl",
      gradient: "bg-gradient-to-r from-purple-600 via-pink-500 to-purple-700",
    },
    dark: {
      bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
      cardBg: "bg-gray-800/90 backdrop-blur-xl",
      border: "border-gray-700",
      text: {
        primary: "text-gray-100",
        secondary: "text-gray-300",
        accent: "text-purple-400",
      },
      shadow: "shadow-2xl hover:shadow-purple-500/20",
      gradient: "bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500",
    },
  };

  const currentColors = colors[theme];

  const StatCard = ({ title, children, icon: Icon, gradient }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={`
        ${currentColors.cardBg} 
        ${currentColors.border} border-2
        ${currentColors.shadow}
        rounded-2xl p-6 
        transition-all duration-300
        relative overflow-hidden
      `}
    >
      {/* Background gradient effect */}
      <div
        className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-xl`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-bold ${currentColors.text.primary}`}>
            {title}
          </h3>
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className={`p-2 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}
          >
            <Icon className="w-5 h-5 text-white" />
          </motion.div>
        </div>
        {children}
      </div>
    </motion.div>
  );

  const ProgressBar = ({ percentage, color }) => (
    <div
      className={`w-full bg-gray-200 ${
        theme === "dark" ? "bg-gray-700" : ""
      } rounded-full h-3 overflow-hidden`}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, delay: 0.5 }}
        className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
      >
        <motion.div
          className="absolute inset-0 bg-white/30"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );

  return (
    <div
      className={`h-screen ${currentColors.bg} transition-all duration-500`}
    >
      {/* Header avec toggle thème */}
      <div className="flex justify-between items-center p-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 3 }}
              className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg"
            >
              <Baby className="w-6 h-6 text-white" />
            </motion.div>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-2 h-2 text-white" fill="currentColor" />
            </motion.div>
          </div>
          <div>
            <h1
              className={`text-3xl font-bold ${currentColors.gradient} bg-clip-text text-transparent`}
            >
              Aperçu de Votre Crèche
            </h1>
            <p className={`${currentColors.text.secondary} text-lg`}>
              Vue d'ensemble de votre crèche
            </p>
          </div>
        </motion.div>
      </div>

      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Section 1: Démographie des Enfants */}
          <StatCard
            title="Démographie des Enfants"
            icon={Baby}
            gradient="from-pink-400 to-rose-400"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span
                  className={`text-3xl font-bold ${currentColors.text.primary}`}
                >
                  {dashboardData.children.total}
                </span>
                <div className="flex gap-2 text-sm">
                  <span
                    className={`px-2 py-1 rounded-lg bg-blue-100 ${
                      theme === "dark" ? "bg-blue-900/30" : ""
                    } text-blue-600`}
                  >
                    ♂ {dashboardData.children.boys}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-lg bg-pink-100 ${
                      theme === "dark" ? "bg-pink-900/30" : ""
                    } text-pink-600`}
                  >
                    ♀ {dashboardData.children.girls}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {dashboardData.children.ageGroups.map((group, index) => (
                  <motion.div
                    key={group.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full bg-gradient-to-r ${group.color}`}
                      />
                      <span
                        className={`text-sm ${currentColors.text.secondary}`}
                      >
                        {group.label}
                      </span>
                    </div>
                    <span
                      className={`font-semibold ${currentColors.text.primary}`}
                    >
                      {group.count}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </StatCard>

          {/* Section 2: Composition du Personnel */}
          <StatCard
            title="Composition du Personnel"
            icon={Users}
            gradient="from-emerald-400 to-teal-400"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className={`text-3xl font-bold ${currentColors.text.primary}`}
                >
                  {dashboardData.staff.total}
                </span>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-emerald-500"
                >
                  <UserCheck className="w-6 h-6" />
                </motion.div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {dashboardData.staff.roles.map((role, index) => {
                  const IconComponent = role.icon;
                  return (
                    <motion.div
                      key={role.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 ${
                        theme === "dark"
                          ? "from-emerald-900/20 to-teal-900/20"
                          : ""
                      } border ${currentColors.border}`}
                    >
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4 text-emerald-600" />
                        <div>
                          <div
                            className={`text-sm font-medium ${currentColors.text.primary}`}
                          >
                            {role.count}
                          </div>
                          <div
                            className={`text-xs ${currentColors.text.secondary}`}
                          >
                            {role.label}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </StatCard>

          {/* Section 3: État des Opérations */}
          <StatCard
            title="État des Opérations"
            icon={Activity}
            gradient="from-purple-400 to-violet-400"
          >
            <div className="space-y-4">
              {/* Taux d'occupation */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span
                    className={`text-sm font-medium ${currentColors.text.secondary}`}
                  >
                    Taux d'occupation
                  </span>
                  <span
                    className={`text-lg font-bold ${currentColors.text.primary}`}
                  >
                    {dashboardData.operations.occupancy.current}/
                    {dashboardData.operations.occupancy.total}
                  </span>
                </div>
                <ProgressBar
                  percentage={dashboardData.operations.occupancy.percentage}
                  color="from-purple-400 to-violet-400"
                />
                <div className="text-right mt-1">
                  <span className="text-sm text-purple-600 font-medium">
                    {dashboardData.operations.occupancy.percentage}%
                  </span>
                </div>
              </div>

              {/* Alertes */}
              <div className="space-y-2">
                {dashboardData.operations.alerts.map((alert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={`p-2 rounded-lg flex items-center gap-2 ${
                      alert.type === "warning"
                        ? `bg-yellow-100 ${
                            theme === "dark" ? "bg-yellow-900/20" : ""
                          } text-yellow-700`
                        : `bg-blue-100 ${
                            theme === "dark" ? "bg-blue-900/20" : ""
                          } text-blue-700`
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">{alert.message}</span>
                  </motion.div>
                ))}
              </div>

              {/* Prochain événement */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 ${
                  theme === "dark" ? "from-indigo-900/20 to-purple-900/20" : ""
                } border ${currentColors.border}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  <span
                    className={`text-sm font-medium ${currentColors.text.primary}`}
                  >
                    Prochain événement
                  </span>
                </div>
                <div className={`text-sm ${currentColors.text.secondary}`}>
                  {dashboardData.operations.nextEvent.title} -{" "}
                  {dashboardData.operations.nextEvent.date} à{" "}
                  {dashboardData.operations.nextEvent.time}
                </div>
              </motion.div>

              {/* Messages non lus */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-xl bg-gradient-to-r from-pink-50 to-rose-50 ${
                  theme === "dark" ? "from-pink-900/20 to-rose-900/20" : ""
                } border ${currentColors.border} cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-pink-600" />
                    <span
                      className={`text-sm font-medium ${currentColors.text.primary}`}
                    >
                      Messages non lus
                    </span>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="bg-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold"
                  >
                    {dashboardData.operations.unreadMessages}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </StatCard>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
