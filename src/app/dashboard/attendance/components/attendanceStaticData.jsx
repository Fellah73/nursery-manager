import {
  Baby,
  Ban,
  ClockAlert,
  GraduationCap,
  Timer,
  Users,
} from "lucide-react";
import { CgBoy } from "react-icons/cg";
import { GiGraduateCap } from "react-icons/gi";
import { MdDone } from "react-icons/md";
import { PiLego } from "react-icons/pi";

// design
export const attendanceSectionColors = {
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
    status: {
      PRESENT: "bg-emerald-100 text-emerald-800 border-emerald-200",
      LATE: "bg-red-100 text-red-800 border-red-200",
      ABSENT: "bg-gray-100 text-gray-800 border-gray-200",
      PENDING: "bg-amber-50 text-amber-800 border-amber-200",
    },
    category: {
      BEBE: "bg-amber-100 text-amber-800 border-amber-300",
      PETIT: "bg-blue-100 text-blue-800 border-blue-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
    },
    capacity: {
      EMPTY: " text-gray-800 border-gray-300",
      QUARTER: " text-blue-800 border-blue-300",
      HALF: " text-yellow-800 border-yellow-300",
      THREE_QUARTER: " text-green-800 border-green-300",
      FULL: " text-red-800 border-red-300",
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
    status: {
      PRESENT: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      LATE: "bg-red-700/40 text-red-300 border-red-600",
      ABSENT: "bg-gray-700/40 text-gray-300 border-gray-600",
      PENDING: "bg-amber-900/40 text-amber-300 border-amber-900",
    },
    category: {
      BEBE: "bg-amber-900/40 text-amber-300 border-amber-700",
      PETIT: "bg-blue-900/40 text-blue-300 border-blue-700",
      MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
    },
    capacity: {
      EMPTY: " text-gray-400 border-gray-600",
      QUARTER: " text-blue-300 border-blue-700",
      HALF: " text-yellow-300 border-yellow-700",
      THREE_QUARTER: " text-green-300 border-green-700",
      FULL: " text-red-300 border-red-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

// objects
export const statusLabels = {
  PRESENT: "Présent",
  ABSENT: "Absent",
  PENDING: "Pas Encore",
  LATE: "En Retard",
};

export const categoryOptions = [
  {
    value: "BEBE",
    label: "Bébé",
    icon: Baby,
    color: "text-amber-500",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    value: "PETIT",
    label: "Petit",
    icon: PiLego,
    color: "text-blue-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    value: "MOYEN",
    label: "Moyen",
    icon: CgBoy,
    color: "text-green-500",
    bgColor: "bg-green-100 dark:bg-green-900/30",
  },
  {
    value: "GRAND",
    label: "Grand",
    icon: GraduationCap,
    color: "text-purple-500",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
];

// functions
export const getStatusIcon = (status) => {
  switch (status) {
    case "PRESENT":
      return MdDone;
    case "ABSENT":
      return Ban;
    case "PENDING":
      return Timer;
    case "LATE":
      return ClockAlert;
    default:
      return Users;
  }
};

export const getCategoryIcon = (category) => {
  switch (category) {
    case "BEBE":
      return Baby;
    case "PETIT":
      return PiLego;
    case "MOYEN":
      return CgBoy;
    case "GRAND":
      return GiGraduateCap;
    default:
      return Users;
  }
};

// formatters
export const getNiceTime = (dateString) => {
  if (!dateString) return "--:--";
  const options = {
    hour: "numeric",
    minute: "numeric",
  };
  const date = new Date(dateString);
  return date.toLocaleTimeString("fr-FR", options);
};

export const getNiceDate = (dateString) => {
  if (!dateString) return "--/--/----";
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", options);
};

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

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      duration: 0.5,
      bounce: 0.3,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 50,
    transition: {
      duration: 0.3,
    },
  },
};
