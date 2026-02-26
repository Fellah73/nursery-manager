import {
  ArrowRightLeft,
  Baby,
  Book,
  Brush,
  Calendar,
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
  BiSolidCircle,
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
export const classroomsSectionColors = {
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

export const assignmentsColors = {
  light: {
    bg: "bg-gradient-to-br from-pink-100 via-pink-50 to-white",
    card: "bg-white/80 backdrop-blur-xl",
    border: "border-pink-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
      secondary:
        "bg-pink-100 hover:bg-pink-200 text-gray-700 border border-pink-200",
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
      "bg-white/70 border-pink-200 focus:border-emerald-500 focus:ring-emerald-500",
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
export const categoriesIcons = {
  ART: Palette,
  MUSIC: Music,
  SPORT: Volleyball,
  READING: Book,
  SCIENCE: TreePine,
  GAME: PiLego,
};

export const slotIcons = {
  ART: Brush,
  MUSIC: MicVocal,
  SPORT: MdStadium,
  READING: Library,
  SCIENCE: MdOutlineForest,
  GAME: Puzzle,
};

export const tabs = [
  {
    id: "assignments",
    label: "Assignations",
    icon: ArrowRightLeft,
    description: "Gestion des enfants assignés",
  },
  {
    id: "schedule",
    label: "Schedule",
    icon: Calendar,
    description: "Planning et horaires",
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

export const mockTeachers = [
  {
    id: "1",
    name: "Marie",
    family_name: "Dupont",
    email: "marie.dupont@education.fr",
    image: "https://images.unsplash.com/photo-1494790108755-2616c78d4de7?w=100",
  },
  {
    id: "2",
    name: "Jean",
    family_name: "Martin",
    email: "jean.martin@education.fr",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
  },
  {
    id: "3",
    name: "Sophie",
    family_name: "Bernard",
    email: "sophie.bernard@education.fr",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
  },
  {
    id: "4",
    name: "Pierre",
    family_name: "Dubois",
    email: "pierre.dubois@education.fr",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
  },
];

export const sampleSchedule = [
  {
    id: 1,
    day: "Lundi",
    timeSlots: [
      {
        id: 1,
        startTime: "08:00",
        endTime: "09:30",
        activity: "Accueil et jeux libres",
        location: "Salle principale",
        attendees: 12,
      },
      {
        id: 2,
        startTime: "09:30",
        endTime: "10:00",
        activity: "Collation matinale",
        location: "Réfectoire",
        attendees: 15,
      },
      {
        id: 3,
        startTime: "10:00",
        endTime: "11:00",
        activity: "Activités dirigées",
        location: "Salle d'activité",
        attendees: 10,
      },
      {
        id: 4,
        startTime: "11:00",
        endTime: "11:45",
        activity: "Jeux extérieurs",
        location: "Cour de récréation",
        attendees: 15,
      },
    ],
  },
  {
    id: 2,
    day: "Mardi",
    timeSlots: [
      {
        id: 5,
        startTime: "08:00",
        endTime: "09:00",
        activity: "Accueil libre",
        location: "Salle principale",
        attendees: 8,
      },
      {
        id: 6,
        startTime: "09:00",
        endTime: "10:30",
        activity: "Éveil musical",
        location: "Salle de musique",
        attendees: 12,
      },
      {
        id: 7,
        startTime: "10:30",
        endTime: "11:30",
        activity: "Arts plastiques",
        location: "Atelier créatif",
        attendees: 10,
      },
    ],
  },
  {
    id: 3,
    day: "Mercredi",
    timeSlots: [
      {
        id: 8,
        startTime: "08:30",
        endTime: "10:00",
        activity: "Lecture et contes",
        location: "Bibliothèque",
        attendees: 14,
      },
      {
        id: 9,
        startTime: "10:00",
        endTime: "11:00",
        activity: "Motricité",
        location: "Gymnase",
        attendees: 12,
      },
      {
        id: 10,
        startTime: "11:00",
        endTime: "12:00",
        activity: "Jeux sensoriels",
        location: "Salle sensorielle",
        attendees: 8,
      },
    ],
  },
];

export const dayNames = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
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

export const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

export const colorMap = {
  Accueil: "bg-blue-100 text-blue-800 border-blue-300",
  Collation: "bg-green-100 text-green-800 border-green-300",
  Activités: "bg-purple-100 text-purple-800 border-purple-300",
  Jeux: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Éveil: "bg-pink-100 text-pink-800 border-pink-300",
  Arts: "bg-indigo-100 text-indigo-800 border-indigo-300",
  Lecture: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Motricité: "bg-orange-100 text-orange-800 border-orange-300",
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

export const getRatioString = (assignments, capacity) => {
  const ratio = assignments / capacity;
  if (ratio == 0) return "EMPTY";
  if (ratio <= 0.25) return "QUARTER";
  if (ratio < 0.5 && ratio >= 0.25) return "HALF";
  if (ratio < 0.75 && ratio >= 0.5) return "THREE_QUARTER";
  if (ratio >= 0.75 && ratio <= 1) return "FULL";
};

export const getCapacityIcon = (capacity) => {
  if (capacity <= 5) return BiSolidCircleQuarter;
  if (capacity <= 10 && capacity > 5) return BiSolidCircleHalf;
  if (capacity <= 15 && capacity > 10) return BiSolidCircleThreeQuarter;
  return BiSolidCircle;
};

// formatters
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

export const transfertModalVariants = {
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

export const classRoomModalVariants = {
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
