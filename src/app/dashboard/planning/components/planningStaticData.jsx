import {
  Baby,
  Book,
  Brush,
  GraduationCap,
  Library,
  MicVocal,
  Music,
  Palette,
  Puzzle,
  TreePine,
  Users,
  Volleyball,
} from "lucide-react";
import {
  BiSolidCircleHalf,
  BiSolidCircleQuarter,
  BiSolidCircleThreeQuarter,
} from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { FaCircle, FaRegCircle } from "react-icons/fa6";
import { GiGraduateCap } from "react-icons/gi";
import { MdOutlineForest, MdStadium } from "react-icons/md";
import { PiLego } from "react-icons/pi";

// design
export const schedulesSectionColors = {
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
    category: {
      BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
      PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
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

export const categoriesColors = {
  dark: {
    ART: "bg-gradient-to-br from-pink-200 via-rose-200 to-fuchsia-300 shadow-pink-300/25",
    MUSIC:
      "bg-gradient-to-br from-violet-200 via-purple-300 to-indigo-400 shadow-purple-300/25",
    SPORT:
      "bg-gradient-to-br from-emerald-200 via-green-300 to-teal-400 shadow-emerald-300/25",
    READING:
      "bg-gradient-to-br from-amber-200 via-yellow-300 to-orange-300 shadow-amber-300/25",
    SCIENCE:
      "bg-gradient-to-br from-lime-200 via-green-200 to-emerald-300 shadow-lime-300/25",
    GAME: "bg-gradient-to-br from-slate-200 via-gray-300 to-zinc-400 shadow-slate-300/25",
  },
  light: {
    ART: "bg-gradient-to-br from-pink-600 via-rose-700 to-fuchsia-800 shadow-pink-700/25",
    MUSIC:
      "bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800 shadow-purple-700/25",
    SPORT:
      "bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800 shadow-emerald-700/25",
    READING:
      "bg-gradient-to-br from-amber-600 via-yellow-700 to-orange-700 shadow-amber-700/25",
    SCIENCE:
      "bg-gradient-to-br from-lime-600 via-green-700 to-emerald-800 shadow-lime-700/25",
    GAME: "bg-gradient-to-br from-slate-600 via-gray-700 to-zinc-800 shadow-slate-700/25",
  },
};

// objects
export const slotIcons = {
  ART: Brush,
  MUSIC: MicVocal,
  SPORT: MdStadium,
  READING: Library,
  SCIENCE: MdOutlineForest,
  GAME: Puzzle,
};

export const categories = [
  {
    value: "ART",
    label: "Art",
    icon: Palette,
    color: "from-pink-500 to-rose-600",
  },
  {
    value: "MUSIC",
    label: "Musique",
    icon: Music,
    color: "from-violet-500 to-purple-600",
  },
  {
    value: "SPORT",
    label: "Sport",
    icon: Volleyball,
    color: "from-emerald-500 to-green-600",
  },
  {
    value: "READING",
    label: "Lecture",
    icon: Book,
    color: "from-amber-500 to-yellow-600",
  },
  {
    value: "SCIENCE",
    label: "Science",
    icon: TreePine,
    color: "from-lime-500 to-green-500",
  },
  {
    value: "GAME",
    label: "Jeux",
    icon: Puzzle,
    color: "from-slate-500 to-gray-600",
  },
];

export const categoryOptions = [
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

export const dayLabels = {
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
  FRIDAY: "Vendredi",
  SATURDAY: "Samedi",
  SUNDAY: "Dimanche",
};

export const categoriesIcons = {
  ART: Palette,
  MUSIC: Music,
  SPORT: Volleyball,
  READING: Book,
  SCIENCE: TreePine,
  GAME: PiLego,
};

export const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

export const dayMapping = {
  SUNDAY: "Dimanche",
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
};

// functions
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

export const getRatioIcon = (assignments, capacity) => {
  const ratio = assignments / capacity;
  if (ratio == 0) return FaRegCircle;
  if (ratio <= 0.25) return BiSolidCircleQuarter;
  if (ratio < 0.5 && ratio >= 0.25) return BiSolidCircleHalf;
  if (ratio < 0.75 && ratio >= 0.5) return BiSolidCircleThreeQuarter;
  if (ratio >= 0.75 && ratio <= 1) return FaCircle;
};

export const getClassRoomCategoryIcon = (category) => {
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
export const generateNicerDate = (dateString) => {
  if (!dateString) return "Prochaine Année";
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const formatDate = (dateString) => {
  if (!dateString) return "Non définie";
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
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

export const scheduleModalVariants = {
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
