import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Settings } from "lucide-react";
import NurserySettingsPanel from "./NurserySettingsPanel";
import {
  itemVariants,
  navigationTabs,
  settingsColors,
} from "./SettingsStaticData";
import { useState } from "react";
import NurseryProfilePanel from "./NurseryProfilePanel";

const SettingsSection = () => {
  const { theme } = useTheme();
  const currentColors = settingsColors[theme];
  const [activeTab, setActiveTab] = useState("schedule");

  return (
    <div className={`min-h-[1400px] ${currentColors.bg} p-6`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center">
            {/* Title & Switching */}
            <div className="flex flex-row items-center justify-between w-full gap-x-8">
              {/* Icon + Title */}
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className={`p-3 rounded-2xl ${currentColors.card} ${currentColors.border} border shadow-lg`}
                >
                  <Settings
                    className={`size-8 md:size-12 ${currentColors.text.accent}`}
                  />
                </div>
                {/* Title */}
                <div>
                  <h1
                    className={`text-3xl font-bold tracking-wider ${currentColors.text.primary}`}
                  >
                    Paramètres de la crèche
                  </h1>
                </div>
              </div>

              {/* Switcher (Settings & Profile) */}
              <div
                className={`rounded-2xl shadow-2xl ${
                  theme === "dark" ? "shadow-slate-800" : "shadow-pink-400"
                } mb-8 border-2 ${currentColors.border}`}
              >
                <div className="p-2">
                  <div className={`flex ${currentColors.bg}  rounded-xl`}>
                    {navigationTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 flex items-center justify-center gap-x-3 space-x-2 p-5 rounded-xl font-medium text-sm tracking-wider transition-all duration-300 ${
                          activeTab === tab.id
                            ? `${currentColors.button.primary} shadow-lg transform scale-[1.08]`
                            : `${currentColors.text.secondary} hover:${
                                theme === "dark" ? "bg-gray-700" : "bg-white/50"
                              } hover:shadow-md`
                        }`}
                      >
                        <tab.icon className="size-7" />
                        <span className="hidden sm:inline text-base">
                          {tab.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nursery Tabs */}
        <div className="flex flex-col gap-6">
          {/* Nursery Settings */}
          {activeTab === "schedule" && (
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="h-full"
            >
              <NurserySettingsPanel />
            </motion.div>
          )}

          {/* Nursery Profile */}
          {activeTab === "profile" && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="h-full"
            >
              <NurseryProfilePanel />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsSection;
