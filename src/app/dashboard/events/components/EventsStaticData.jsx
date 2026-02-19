import {
  Baby,
  Bus,
  Cake,
  Calendar1,
  Drama,
  GraduationCap,
  PartyPopper,
} from "lucide-react";
import { CgBoy } from "react-icons/cg";
import { PiLego } from "react-icons/pi";

// design
export const eventsSectionColors = {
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
    category: {
      BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
      PETIT: "bg-amber-100 text-amber-800 border-amber-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
    },
    visiblity: {
      PUBLISHED: "bg-amber-300 text-amber-800 border-amber-400",
      UNPUBLISHED: "bg-red-300 text-red-800 border-red-400",
    },
    eventType: {
      BIRTHDAY: "bg-pink-300 text-pink-800 border-pink-400",
      FIELD_TRIP: "bg-orange-300 text-orange-800 border-orange-400",
      CELEBRATION: "bg-purple-300 text-purple-800 border-purple-400",
      PERFORMANCE: "bg-amber-300 text-amber-800 border-amber-400",
      OTHER: "bg-teal-300 text-teal-800 border-teal-400",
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
    category: {
      BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
      PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
      MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
    },
    visiblity: {
      PUBLISHED: "bg-amber-900/40 text-amber-300 border-amber-700",
      UNPUBLISHED: "bg-red-900/40 text-red-300 border-red-700",
    },
    eventType: {
      BIRTHDAY: "bg-pink-900/40 text-pink-300 border-pink-700",
      FIELD_TRIP: "bg-orange-900/40 text-orange-300 border-orange-700",
      CELEBRATION: "bg-purple-900/40 text-purple-300 border-purple-700",
      PERFORMANCE: "bg-amber-900/40 text-amber-300 border-amber-700",
      OTHER: "bg-teal-900/40 text-teal-300 border-teal-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

// data objects
export const eventsStats = [
  {
    type: "total",
    label: "Total Evenements",
    icon: Calendar1,
    iconColor: {
      dark: "teal-400",
      light: "teal-700",
    },
  },
  {
    type: "excursions",
    label: "Total Excursion",
    icon: Bus,
    iconColor: {
      dark: "orange-300",
      light: "orange-700",
    },
  },
  {
    type: "special_days",
    label: "Journées Spéciales",
    icon: PartyPopper,
    iconColor: {
      dark: "purple-300",
      light: "purple-700",
    },
  },
  {
    type: "spectacles",
    label: "Total Spectacles",
    icon: Drama,
    iconColor: {
      dark: "amber-400",
      light: "stone-600",
    },
  },
  {
    type: "anniversaires",
    label: "Totals Anniversaires",
    icon: Cake,
    iconColor: {
      dark: "pink-400",
      light: "pink-600",
    },
  },
];

export const eventTypeOptions = [
  { value: "BIRTHDAY", label: "Anniversaire", icon: Cake },
  { value: "FIELD_TRIP", label: "Sortie", icon: Bus },
  { value: "CELEBRATION", label: "Fête/Célébration", icon: PartyPopper },
  { value: "PERFORMANCE", label: "Spectacle", icon: Drama },
  { value: "OTHER", label: "Autre", icon: Calendar1 },
];

export const categories = [
  {
    value: "BEBE",
    label: "Bébé",
    icon: Baby,
    color: "text-pink-500",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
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

// constants
export const DAYS_FR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export const MONTHS_FR = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

// variants
export const deleteModalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    rotateX: -15,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: "spring",
      duration: 0.6,
      bounce: 0.3,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    rotateX: 15,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
};

export const warningIconVariants = {
  initial: { scale: 0, rotate: -180 },
  animate: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      duration: 0.8,
      bounce: 0.6,
      delay: 0.2,
    },
  },
  pulse: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1 + 0.3,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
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
