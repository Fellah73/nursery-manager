import { Baby, Edit3, Frown, Lock, Pen, Puzzle, User } from "lucide-react";
import { FaPeopleGroup, FaPeopleRobbery } from "react-icons/fa6";
import { PiLego } from "react-icons/pi";

// design
export const teachersSectionColors = {
  light: {
    bg: "bg-pink-200",
    card: "bg-pink-100 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
      secondary:
        "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
      danger:
        "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white",
      warning:
        "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white",
    },
    in_care: {
      little: "bg-yellow-200 text-yellow-800 border-yellow-500",
      lot: "bg-green-100 text-green-800 border-green-200",
      empty: "bg-slate-100 text-slate-800 border-slate-200",
    },
    spec: {
      BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
      PETIT: "bg-amber-100 text-amber-800 border-amber-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
    },
    hover: "hover:shadow-xl hover:shadow-emerald-100/50",
    input:
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
  },
  dark: {
    bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
    card: "bg-gray-900/50 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      secondary:
        "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
      danger:
        "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white",
      warning:
        "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white",
    },
    in_care: {
      little: "bg-yellow-500/40 text-yellow-300 border-yellow-700",
      lot: "bg-green-700/40 text-green-300 border-green-600",
      empty: "bg-gray-700/40 text-gray-300 border-gray-600",
    },
    spec: {
      BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
      PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
      MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

// functions
export const getClassCategoryIcon = (spec) => {
  switch (spec) {
    case "BEBE":
      return Baby;
    case "PETIT":
      return Puzzle;
    case "MOYEN":
      return PiLego;
    case "GRAND":
      return Pen;
    default:
      return Pen;
  }
};

export const getInCareIcon = (childInCare) => {
  if (childInCare === 0) return Frown;
  if (childInCare > 0 && childInCare < 5) {
    return User;
  } else if (childInCare >= 5 && childInCare < 10) {
    return FaPeopleRobbery;
  } else {
    return FaPeopleGroup;
  }
};

// objects
export const actionButtons = [
  { icon: Edit3, title: "Modifier" },
  {
    icon: Lock,
    title: "Réinitialiser mot de passe",
  },
];

// variants
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};
