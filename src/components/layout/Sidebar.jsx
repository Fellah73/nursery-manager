"use client";
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Baby } from "lucide-react";
import { sidebarItems } from "@/data/staticData";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const pathname = usePathname();
  useEffect(() => {
    const currentTab = sidebarItems.find(
      (item) =>
        item.href &&
        (pathname === item.href || pathname.startsWith(`${item.href}/`))
    );

    if (currentTab) {
      setActiveTab(currentTab.id);
    } else {
      // Default to dashboard if no match found
      setActiveTab("dashboard");
    }
  }, [pathname]);
  return (
    <div className="z-10 sticky left-0 w-64 bg-white dark:bg-gray-900 shadow-xl border-r border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-blue-500 rounded-xl flex items-center justify-center">
            <Baby className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Crèche Les Petits Anges
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Gestion quotidienne
            </p>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              onClick={() => {
                window.location.href = item.href;
              }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-pink-50 to-blue-50 dark:from-pink-900/20 dark:to-blue-900/20 text-blue-600 dark:text-blue-400 border-l-4 border-blue-500"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
              }`}
            >
              {Icon && <Icon className="w-5 h-5" />}
              <span className="font-medium">{item.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

Sidebar.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.elementType,
    })
  ),
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func,
};

export default Sidebar;
