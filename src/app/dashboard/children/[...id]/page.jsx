"use client";

import config from "@/config/environment";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import {
  Cake,
  Calendar,
  ClipboardList,
  Dot,
  GraduationCap,
  HeartPulse,
  Home,
  MapPin,
  Mars,
  Notebook,
  Pen,
  Phone,
  Plus,
  Stethoscope,
  TowerControl,
  User,
  Venus,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaAllergies, FaVirus } from "react-icons/fa";
import {
  allergyData,
  getAge as calculateAge,
  formatDate2
} from "../components/childrenStaticData";
import EditContactModal from "./components/editContactModal";
import EditMedicalModal from "./components/editMedicalModal";
import VaccinationStatusSection from "./components/vaccinationStatusSelection";

export default function ChildDetailPage({ params }) {
  const unwrappedParams = React.use(params);
  const { user } = useUser();
  const { id } = unwrappedParams;

  const { theme } = useTheme();
  const [childData, setChildData] = useState(null);
  const [allergies, setAllergies] = useState([]);
  const [editModal, setEditModal] = useState({
    contactModals: {
      address: false,
      contact: false,
    },
    otherModals: {
      special_needs: false,
      medical: false,
      notes: false,
    },
  });

  const handleClose = () => {
    setEditModal({
      contactModals: {
        ...editModal.contactModals,
        address: false,
        contact: false,
      },
      otherModals: {
        ...editModal.otherModals,
        medical: false,
        special_needs: false,
        notes: false,
      },
    });
  };

  useEffect(() => {
    if (!id || id.length === 0) return;

    if (!user) return;

    const fetchChildData = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/children/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setChildData(data.data);
        setAllergies(data.data.allergies || []);
      } catch (error) {
        console.error("Error fetching child data:", error);
      }
    };

    fetchChildData();
  }, [id, user]);

  useEffect(() => {
    if (childData) {
      // Process and organize allergies by category
      if (childData.allergies) {
        const allergiesByCategory = {};

        // Parse the allergies string and organize by category
        const allergiesArray = childData.allergies
          .split(",")
          .map((item) => item.trim());

        allergiesArray.forEach((item) => {
          if (item.includes("-")) {
            const [category, name] = item.split("-").map((part) => part.trim());
            if (!allergiesByCategory[category]) {
              allergiesByCategory[category] = [];
            }
            allergiesByCategory[category].push(name);
          }
        });

        const formattedAllergies = Object.entries(allergiesByCategory)
          .map(([category, names]) => {
            return `${category}-${names.join(".")}`;
          })
          .join(",");

        setAllergies(formattedAllergies);
      }
    }
  }, [childData]);

  if(!childData) {
    return (
      <div className="h-[4000px] flex items-center justify-center">
        <div className="text-center">
          <svg
            className="animate-spin h-10 w-10 text-pink-500 mx-auto mb-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`h-[4000px] transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
          : "bg-gradient-to-br from-pink-100 via-pink-100 to-white"
      }`}
    >
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Header */}
          <div className="lg:col-span-2">
            {/* Profile Header */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl p-8 mb-8 ${
                theme === "dark"
                  ? "bg-gradient-to-r from-slate-800/80 to-slate-700/80 border border-slate-600"
                  : "bg-gradient-to-r from-white/90 to-pink-50/90 border border-pink-200"
              } backdrop-blur-sm shadow-lg`}
            >
              {/* Background decoration */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full -translate-y-48 translate-x-48" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-400 to-purple-500 rounded-full translate-y-32 -translate-x-32" />
              </div>

              <div className="relative flex items-start gap-8">
                {/* Avatar */}
                <motion.div whileHover={{ scale: 1.05 }} className="relative">
                  <div className="size-32 lg:size-36 rounded-2xl overflow-hidden shadow-xl ring-4 ring-white/20">
                    <img
                      src={
                        childData.profile_picture ||
                        "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/dc637dc0-26b6-4df1-9ce0-e656842a78f5.png"
                      }
                      alt={childData.full_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Profile Info */}
                <div className="flex-1">
                  <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`text-4xl font-bold mb-3 ${
                      theme === "dark" ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {childData.full_name.includes("_") ? (
                      <span>{childData.full_name.split("_").join(" ")}</span>
                    ) : (
                      childData.full_name
                    )}
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-8 md:px-4 gap-x-8 gap-y-2 items-center mb-4"
                  >
                    <div
                      className={`max-w-sm flex items-center gap-x-4 px-5 py-3 rounded-full text-sm lg:text-lg font-medium ${
                        childData.gender === "F"
                          ? "bg-pink-100 text-pink-700 border border-pink-200"
                          : "bg-blue-100 text-blue-700 border border-blue-200"
                      }`}
                    >
                      {childData.gender === "F" ? (
                        <Venus className="size-6" />
                      ) : (
                        <Mars className="size-6" />
                      )}
                      {childData.gender === "F" ? "Fille" : "Garçon"}
                    </div>

                    <div className="flex items-center gap-x-4 px-5 py-3 rounded-full text-base font-medium bg-purple-100 text-purple-700 border border-purple-200">
                      <Cake className="size-6" />
                      {calculateAge(childData.birth_date)} ans
                    </div>

                    <div
                      className={`flex items-center gap-x-4 px-5 py-3 rounded-full text-base lg:text-lg font-medium ${
                        theme === "dark"
                          ? "bg-slate-700 text-slate-200 border border-slate-600"
                          : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      <GraduationCap className="size-6" />
                      {childData.class_group || "non orienté"}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className={`flex items-center gap-2 text-base ${
                      theme === "dark" ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    <Calendar className="size-6" />
                    Né le {formatDate2(childData.birth_date)}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Main Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Information */}
                <div className="">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className={`col-span-2 rounded-2xl p-6 ${
                      theme === "dark"
                        ? "bg-slate-800/80 border border-slate-600"
                        : "bg-white border border-pink-200"
                    } backdrop-blur-sm shadow-lg`}
                  >
                    <div className="flex flex-row items-center gap-3 mb-6">
                      <div className={`p-2 rounded-lg`}>
                        <Phone
                          className={`size-8 ${
                            theme === "dark" ? "text-red-100" : "text-pink-500"
                          }`}
                        />
                      </div>
                      <h2
                        className={`text-xl lg:text-2xl font-bold ${
                          theme === "dark" ? "text-white" : "text-pink-400"
                        }`}
                      >
                        Contacts d'urgence
                      </h2>
                      <button
                        onClick={() => {
                          setEditModal({
                            ...editModal,
                            contactModals: {
                              ...editModal.contactModals,
                              contact: true,
                            },
                          });
                        }}
                        className="ml-auto text-sm text-blue-500 hover:underline hover:cursor-pointer "
                      >
                        <Pen
                          className={`size-8 ${
                            theme === "dark" ? "text-gray-200" : "text-pink-500"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div
                        className={`p-4 rounded-lg ${
                          theme === "dark" ? "bg-slate-700/50" : "bg-pink-100"
                        }`}
                      >
                        <h3
                          className={`font-semibold tracking-wider mb-3 ${
                            theme === "dark"
                              ? "text-slate-200"
                              : "text-slate-700"
                          }`}
                        >
                          Contact Principal
                        </h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User
                              className={`size-6 ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-pink-500"
                              }`}
                            />
                            <span
                              className={`text-lg tracking-wide  ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {childData.emergency_contact ??
                                "contact non renseigné"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone
                              className={`size-6 ${
                                theme === "dark"
                                  ? "text-red-400"
                                  : "text-red-500"
                              }`}
                            />
                            <span
                              className={`text-lg tracking-wide ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {childData.emergency_phone ??
                                "numéro non renseigné"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`p-4 rounded-lg ${
                          theme === "dark" ? "bg-slate-700/50" : "bg-pink-100"
                        }`}
                      >
                        <h3
                          className={`font-semibold tracking-wider mb-3 ${
                            theme === "dark"
                              ? "text-slate-200"
                              : "text-slate-700"
                          }`}
                        >
                          Contact Secondaire
                        </h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User
                              className={`size-6 ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-pink-500"
                              }`}
                            />
                            <span
                              className={`text-lg tracking-wide ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {childData.secondary_emergency_contact ??
                                "contact non renseigné"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone
                              className={`size-6 ${
                                theme === "dark"
                                  ? "text-red-400"
                                  : "text-red-500"
                              }`}
                            />
                            <span
                              className={`text-lg tracking-wide ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {childData.secondary_emergency_phone ??
                                "numéro non renseigné"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Address Information */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className={`col-span-1 rounded-2xl p-6 ${
                      theme === "dark"
                        ? "bg-slate-800/80 border border-slate-600"
                        : "bg-white border border-pink-200"
                    } backdrop-blur-sm shadow-lg`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg ">
                        <MapPin
                          className={`size-8 ${
                            theme === "dark"
                              ? "text-emerald-100"
                              : "text-emerald-500"
                          }`}
                        />
                      </div>
                      <h2
                        className={`text-xl lg:text-2xl tracking-wider font-bold ${
                          theme === "dark" ? "text-white" : "text-slate-800"
                        }`}
                      >
                        Adresse
                      </h2>
                      <button
                        className={`text-base ml-auto hover:underline hover:cursor-pointer`}
                        onClick={() => {
                          setEditModal({
                            ...editModal,
                            contactModals: {
                              ...editModal.contactModals,
                              address: true,
                            },
                          });
                        }}
                      >
                        <Pen
                          className={`size-6 ${
                            theme === "dark"
                              ? "text-green-100"
                              : "text-emerald-500"
                          }`}
                        />
                      </button>
                    </div>

                    <div
                      className={`p-6 rounded-lg ${
                        theme === "dark" ? "bg-slate-700/50" : "bg-green-50"
                      }`}
                    >
                      <div className="space-y-4 font-semibold">
                        <div className="flex flex-row gap-x-4 items-center">
                          <Home
                            className={`size-8 ${
                              theme === "dark"
                                ? "text-slate-300"
                                : "text-emerald-500"
                            }`}
                          />
                          <span
                            className={`text-lg tracking-wider ${
                              theme === "dark"
                                ? "text-slate-300"
                                : "text-slate-600"
                            }`}
                          >
                            {childData.address}
                          </span>
                        </div>
                        <div className="flex flex-row gap-x-4 items-center">
                          <TowerControl
                            className={`size-8 ${
                              theme === "dark"
                                ? "text-slate-300"
                                : "text-emerald-500"
                            }`}
                          />
                          <span
                            className={`text-lg tracking-wider ${
                              theme === "dark"
                                ? "text-slate-300"
                                : "text-slate-600"
                            }`}
                          >
                            {childData.city}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  {/* Notes */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className={`rounded-2xl p-6 ${
                      theme === "dark"
                        ? "bg-slate-800/80 border border-slate-600"
                        : "bg-white border border-pink-200"
                    } backdrop-blur-sm shadow-lg`}
                  >
                    <div className="flex items-ce nter gap-3 mb-6">
                      <div className="p-2 rounded-lg">
                        <Notebook
                          className={`size-6 ${
                            theme === "dark"
                              ? "text-fuchsia-200"
                              : "text-fuchsia-400"
                          }`}
                        />
                      </div>
                      <h2
                        className={`text-xl md:text-2xl tracking-wider font-bold ${
                          theme === "dark" ? "text-white" : "text-slate-800"
                        }`}
                      >
                        Notes sur{" "}
                        {childData.full_name
                          .split("-")[0]
                          .charAt(0)
                          .toUpperCase() +
                          childData.full_name
                            .split("-")[0]
                            .slice(1)
                            .toLowerCase()}
                      </h2>
                      <button
                        className={`text-base ml-auto hover:underline hover:cursor-pointer`}
                        onClick={() => {
                          setEditModal({
                            ...editModal,
                            otherModals: {
                              ...editModal.otherModals,
                              notes: true,
                            },
                          });
                        }}
                      >
                        <Plus
                          className={`size-8 ${
                            theme === "dark" ? "text-white" : "text-fuchsia-400"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {childData.notes &&
                      childData.notes.length > 0 &&
                      Array.isArray(childData.notes) &&
                      childData.notes.length > 0 ? (
                        childData.notes.map((note, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.0 + index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className={`p-3 rounded-lg ${
                              theme === "dark"
                                ? "bg-slate-700/50  border-slate-600"
                                : "bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200"
                            } border`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{note.icon}</span>
                              <span
                                className={`text-sm font-bold ${
                                  theme === "dark"
                                    ? "text-slate-300"
                                    : "text-slate-700"
                                }`}
                              >
                                {note.activity.charAt(0).toUpperCase() +
                                  note.activity.slice(1)}
                              </span>
                            </div>
                          </motion.div>
                        ))
                      ) : typeof childData.notes === "string" ? (
                        childData.notes.length > 0 &&
                        childData.notes.split(",").map((activity, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.0 + index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className={`px-2 rounded-lg ${
                              theme === "dark"
                                ? "bg-slate-700/50"
                                : "bg-gradient-to-r from-pink-50 to-purple-50"
                            } dark:border-slate-600`}
                          >
                            <div className="flex flex-row items-center gap-x-1">
                              <Dot
                                className={`size-12 ${
                                  theme === "dark"
                                    ? "text-slate-200"
                                    : "text-fuchsia-300"
                                }`}
                              />
                              <span
                                className={`text-lg tracking-widest font-semibold ${
                                  theme === "dark"
                                    ? "text-slate-300"
                                    : "text-slate-700"
                                }`}
                              >
                                {activity.trim().charAt(0).toUpperCase() +
                                  activity.trim().slice(1)}
                              </span>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <p className="p-4 tracking-wider text-base text-pink-500">
                          Aucune activité enregistrée
                        </p>
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
          {/* Right Column - Medical & Activities */}
          <div className="flex flex-col space-y-4">
            {/* Medical Information */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className={`rounded-2xl p-6 ${
                theme === "dark"
                  ? "bg-slate-800/80 border border-slate-600"
                  : "bg-white border border-pink-200"
              } backdrop-blur-sm shadow-lg`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg`}>
                  <Stethoscope
                    className={`size-6 ${
                      theme === "dark" ? "text-slate-200" : "text-slate-800"
                    }`}
                  />
                </div>
                <h2
                  className={`text-xl font-bold ${
                    theme === "dark" ? "text-white" : "text-slate-800"
                  }`}
                >
                  Informations médicales
                </h2>
              </div>

              <div className="space-y-4">
                {/* blood type */}
                <div
                  className={`flex flex-row items-center justify-between py-3 pr-1 pl-2 rounded-lg ${
                    theme === "dark" ? "bg-slate-700/50" : "bg-purple-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-x-4 mb-1 px-4">
                    <HeartPulse
                      className={`size-8 ${
                        theme === "dark" ? "text-red-200" : "text-red-700"
                      }`}
                    />
                    <span
                      className={`text-base tracking-wider font-medium ${
                        theme === "dark" ? "text-red-200" : "text-red-700"
                      }`}
                    >
                      GROUPE SANGUIN
                    </span>
                  </div>
                  <span
                    className={`font-semibold tracking-wider text-lg px-5 ${
                      theme === "dark" ? "text-red-200" : "text-red-700"
                    }`}
                  >
                    {childData.blood_type}
                  </span>
                </div>

                {/* Allergies */}
                <div
                  className={`p-4 rounded-lg ${
                    theme === "dark" ? "bg-slate-700/50" : "bg-amber-50"
                  }`}
                >
                  <div className="flex flex-row gap-x-4 items-center mb-3 px-4">
                    <FaAllergies
                      className={`size-6 ${
                        theme === "dark" ? "text-yellow-200" : "text-yellow-700"
                      }`}
                    />
                    <span
                      className={`text-base tracking-wider font-medium ${
                        theme === "dark" ? "text-yellow-200" : "text-yellow-700"
                      }`}
                    >
                      ALLERGIES
                    </span>
                  </div>

                  {childData.allergies && childData.allergies.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-4 mt-2">
                      {allergies &&
                        allergies.length > 0 &&
                        allergies.split(",").map((item, index) => {
                          const [category, name] = item
                            .split("-")
                            .map((part) => part.trim());
                          const categoryColors = {
                            alimentaires:
                              theme === "dark"
                                ? "bg-red-800/50 border-orange-700"
                                : "bg-red-100 border-orange-200",
                            respiratoires:
                              theme === "dark"
                                ? "bg-blue-800/50 border-blue-700"
                                : "bg-blue-100 border-blue-200",
                            medicaments:
                              theme === "dark"
                                ? "bg-purple-800/50 border-purple-700"
                                : "bg-purple-100 border-purple-200",
                            contact:
                              theme === "dark"
                                ? "bg-green-800/50 border-emerald-700"
                                : "bg-green-100 border-emerald-200",
                          };

                          const defaultColor =
                            theme === "dark"
                              ? "bg-slate-700/50 border-slate-600"
                              : "bg-amber-100 border-amber-200";
                          const bgColor =
                            category && categoryColors[category]
                              ? categoryColors[category]
                              : defaultColor;

                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.1 * index }}
                              className={`px-3 py-2 rounded-lg border ${bgColor} flex flex-col`}
                            >
                              {category && (
                                <div className="mb-1 flex flex-row items-center gap-x-2">
                                  {allergyData[category]?.icon &&
                                    React.createElement(
                                      allergyData[category].icon,
                                      {
                                        className: `size-4 ${allergyData[category].color}`,
                                      }
                                    )}
                                  <span
                                    className={`text-sm tracking-wider font-medium mb-1 ${allergyData[category]?.color}`}
                                  >
                                    {category}
                                  </span>{" "}
                                </div>
                              )}
                              <div className="space-y-1">
                                {name ? (
                                  name.split(".").map((allergyItem, i) => (
                                    <div
                                      className="pl-2 flex flex-row gap-x-2 items-center"
                                      key={i}
                                    >
                                      {allergyData[category].allergies.find(
                                        (a) => a.name === allergyItem.trim()
                                      )?.icon &&
                                        React.createElement(
                                          allergyData[category].allergies.find(
                                            (a) => a.name === allergyItem.trim()
                                          ).icon,
                                          {
                                            className: `size-4 ${allergyData[category].color}`,
                                          }
                                        )}
                                      <span
                                        key={i}
                                        className={`block font-semibold ${allergyData[category].color}`}
                                      >
                                        {allergyItem.trim()}
                                      </span>{" "}
                                    </div>
                                  ))
                                ) : (
                                  <span
                                    className={`font-semibold ${
                                      theme === "dark"
                                        ? "text-slate-200"
                                        : "text-slate-700"
                                    }`}
                                  >
                                    {item}
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                    </div>
                  ) : (
                    <p
                      className={`${
                        theme === "dark" ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      Aucune allergie connue
                    </p>
                  )}
                </div>

                {/* Vaccination Status */}
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark"
                      ? "bg-slate-700/50"
                      : childData.vaccination_status === "COMPLETE"
                      ? "bg-green-50"
                      : childData.vaccination_status === "INCOMPLETE"
                      ? "bg-red-50"
                      : "bg-slate-50"
                  }`}
                >
                  <VaccinationStatusSection
                    childData={childData}
                    setChildData={setChildData}
                    theme={theme}
                  />
                </div>

                {/* Infos Médicales */}
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-violet-900/50" : "bg-violet-50"
                  }`}
                >
                  <div className="flex flex-row items-center gap-x-4 mb-1 px-4">
                    <FaVirus
                      className={`size-6 ${
                        theme === "dark" ? "text-violet-300" : "text-violet-500"
                      }`}
                    />
                    <span
                      className={`text-lg tracking-wider font-medium ${
                        theme === "dark" ? "text-violet-300" : "text-violet-500"
                      }`}
                    >
                      Maladies et problèmes
                    </span>
                    <button
                      className="ml-auto text-sm text-violet-500 hover:underline hover:cursor-pointer"
                      onClick={() => {
                        setEditModal({
                          ...editModal,
                          otherModals: {
                            ...editModal.otherModals,
                            medical: true,
                          },
                        });
                      }}
                    >
                      <Plus
                        className={`size-8 font-bold ${
                          theme === "dark"
                            ? "text-violet-300"
                            : "text-violet-500"
                        }`}
                      />
                    </button>
                  </div>
                  <div>
                    {childData.medical_info &&
                    Array.isArray(childData.medical_info) &&
                    childData.medical_info.length > 0 ? (
                      childData.medical_info.map((need, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.0 + index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className={`p-3 rounded-lg`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-sm font-bold ${
                                theme === "dark"
                                  ? "text-violet-300"
                                  : "text-violet-700"
                              }`}
                            >
                              {need.activity.charAt(0).toUpperCase() +
                                need.activity.slice(1)}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    ) : typeof childData.medical_info === "string" ? (
                      childData.medical_info.length > 0 &&
                      childData.medical_info.split(",").map((info, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.0 + index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className={`px-3 rounded-lg`}
                        >
                          <div className="flex flex-row items-center gap-x-1">
                            <Dot
                              className={`size-12 ${
                                theme === "dark"
                                  ? "text-violet-200"
                                  : "text-violet-300"
                              }`}
                            />
                            <span
                              className={`text-base tracking-widest font-semibold ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {info.trim().charAt(0).toUpperCase() +
                                info.trim().slice(1)}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <p className="py-2 px-6 text-base tracking-wide font-semibold text-slate-500">
                        Aucune maladie enregistré
                      </p>
                    )}
                  </div>
                </div>

                {/* Special Needs */}
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-teal-800/50" : "bg-emerald-50"
                  }`}
                >
                  <div className="flex flex-row items-center gap-x-4 mb-1 px-4">
                    <ClipboardList
                      className={`size-6 ${
                        theme === "dark" ? "text-teal-300" : "text-teal-500"
                      }`}
                    />
                    <span
                      className={`text-lg tracking-wider font-medium ${
                        theme === "dark" ? "text-teal-300" : "text-teal-500"
                      }`}
                    >
                      Besoins médicaux
                    </span>
                    <button
                      className="ml-auto text-sm text-teal-500 hover:underline hover:cursor-pointer"
                      onClick={() => {
                        setEditModal({
                          ...editModal,
                          otherModals: {
                            ...editModal.otherModals,
                            special_needs: true,
                          },
                        });
                      }}
                    >
                      <Plus
                        className={`size-8 ${
                          theme === "dark" ? "text-teal-300" : "text-teal-500"
                        }`}
                      />
                    </button>
                  </div>
                  <div>
                    {childData.special_needs &&
                    Array.isArray(childData.special_needs) &&
                    childData.special_needs.length > 0 ? (
                      childData.special_needs.length > 0 &&
                      childData.special_needs.map((need, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.0 + index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className={`p-3 rounded-lg`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-sm font-bold ${
                                theme === "dark"
                                  ? "text-teal-300"
                                  : "text-teal-700"
                              }`}
                            >
                              {need.activity.charAt(0).toUpperCase() +
                                need.activity.slice(1)}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    ) : typeof childData.special_needs === "string" ? (
                      childData.special_needs.length > 0 &&
                      childData.special_needs.split(",").map((need, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.0 + index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className={`px-3 rounded-lg`}
                        >
                          <div className="flex flex-row items-center gap-x-1">
                            <Dot
                              className={`size-12 ${
                                theme === "dark"
                                  ? "text-slate-200"
                                  : "text-teal-300"
                              }`}
                            />
                            <span
                              className={`text-base tracking-widest font-semibold ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {need.trim().charAt(0).toUpperCase() +
                                need.trim().slice(1)}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        Aucune besoin médical enregistré
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modals */}

      {/* Edit Modals */}
      {editModal.contactModals.address && (
        <EditContactModal
          isOpen={true}
          onClose={() => handleClose()}
          childData={childData}
          setChildData={setChildData}
          type={"address"}
        />
      )}

      {/* Edit Contact Modal */}
      {editModal.contactModals.contact && (
        <EditContactModal
          isOpen={true}
          onClose={() => handleClose()}
          childData={childData}
          setChildData={setChildData}
          type={"contact"}
        />
      )}

      {/* Edit Medical Modal */}
      {editModal.otherModals.medical && (
        <EditMedicalModal
          isOpen={true}
          onClose={() => handleClose()}
          childData={childData}
          setChildData={setChildData}
          type={"medical_info"}
        />
      )}

      {/* Edit Special Needs Modal */}
      {editModal.otherModals.special_needs && (
        <EditMedicalModal
          isOpen={true}
          onClose={() => handleClose()}
          childData={childData}
          setChildData={setChildData}
          type={"special_needs"}
        />
      )}

      {/* Edit Notes Modal */}
      {editModal.otherModals.notes && (
        <EditMedicalModal
          isOpen={true}
          onClose={() => handleClose()}
          childData={childData}
          setChildData={setChildData}
          type={"notes"}
        />
      )}
    </div>
  );
}
