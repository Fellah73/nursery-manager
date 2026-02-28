import {
  Baby,
  Bus,
  Cake,
  Calendar,
  CalendarCheck,
  Drama,
  GraduationCap,
  PartyPopper,
  School,
  Users,
  Utensils,
} from "lucide-react";
import {
  BiSolidCircleHalf,
  BiSolidCircleQuarter,
  BiSolidCircleThreeQuarter,
} from "react-icons/bi";
import { CgBoy } from "react-icons/cg";
import { FaCircle, FaRegCircle } from "react-icons/fa6";
import { PiLego } from "react-icons/pi";

// design
export const overviewColors = {
  light: {
    bg: "bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50",
    card: "bg-pink-50 backdrop-blur-xl border border-gray-200",
    cardHover:
      "hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-300",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    statCard: {
      users: "text-blue-600",
      children: "text-pink-600",
      teachers: "text-purple-600",
      classes: "text-emerald-600",
      events: "text-amber-600",
      attendance: "text-cyan-600",
      meals: "text-lime-600",
      schedules: "text-indigo-600",
    },
    badge: {
      success: "bg-emerald-100 text-emerald-800 border-emerald-300",
      warning: "bg-amber-100 text-amber-800 border-amber-300",
      danger: "bg-red-100 text-red-800 border-red-300",
      info: "bg-blue-100 text-blue-800 border-blue-300",
    },
    age: {
      2: "bg-emerald-100 text-emerald-800 border-emerald-200",
      3: "bg-amber-100 text-amber-800 border-amber-200",
      4: "bg-red-200 text-red-800 border-red-300",
      5: "bg-purple-100 text-purple-800 border-purple-200",
    },
    capacity: {
      EMPTY: " text-gray-800 border-gray-300",
      QUARTER: " text-blue-800 border-blue-300",
      HALF: " text-yellow-800 border-yellow-300",
      THREE_QUARTER: " text-green-800 border-green-300",
      FULL: " text-red-800 border-red-300",
    },
    category: {
      BEBE: "bg-amber-100 text-amber-800 border-amber-300",
      PETIT: "bg-blue-100 text-blue-800 border-blue-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
    },
    eventType: {
      BIRTHDAY: "bg-pink-300 text-pink-800 border-pink-400",
      FIELD_TRIP: "bg-orange-300 text-orange-800 border-orange-400",
      CELEBRATION: "bg-purple-300 text-purple-800 border-purple-400",
      PERFORMANCE: "bg-amber-300 text-amber-800 border-amber-400",
      OTHER: "bg-teal-300 text-teal-800 border-teal-400",
    },
  },
  dark: {
    bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
    card: "bg-gray-800/60 backdrop-blur-xl border border-gray-700",
    cardHover:
      "hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-400",
      accent: "text-emerald-400",
    },
    statCard: {
      users: "text-blue-400",
      children: "text-pink-400",
      teachers: "text-purple-400",
      classes: "text-emerald-400",
      events: "text-amber-400",
      attendance: "text-cyan-400",
      meals: "text-lime-400",
      schedules: "text-indigo-400",
    },
    badge: {
      success: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      warning: "bg-amber-900/40 text-amber-300 border-amber-700",
      danger: "bg-red-900/40 text-red-300 border-red-700",
      info: "bg-blue-900/40 text-blue-300 border-blue-700",
    },
    age: {
      2: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      3: "bg-blue-900/40 text-blue-300 border-blue-700",
      4: "bg-red-600/40 text-red-300 border-red-700",
      5: "bg-purple-900/40 text-purple-300 border-purple-700",
    },
    capacity: {
      EMPTY: " text-gray-400 border-gray-600",
      QUARTER: " text-blue-300 border-blue-700",
      HALF: " text-yellow-300 border-yellow-700",
      THREE_QUARTER: " text-green-300 border-green-700",
      FULL: " text-red-300 border-red-700",
    },
    category: {
      BEBE: "bg-amber-100 text-amber-800 border-amber-300",
      PETIT: "bg-blue-100 text-blue-800 border-blue-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
    },
    eventType: {
      BIRTHDAY: "bg-pink-900/40 text-pink-300 border-pink-700",
      FIELD_TRIP: "bg-orange-900/40 text-orange-300 border-orange-700",
      CELEBRATION: "bg-purple-900/40 text-purple-300 border-purple-700",
      PERFORMANCE: "bg-amber-900/40 text-amber-300 border-amber-700",
      OTHER: "bg-teal-900/40 text-teal-300 border-teal-700",
    },
  },
};

// objects
export const statsConfig = [
  {
    key: "users",
    label: "Utilisateurs",
    icon: Users,
    gradient: "users",
    link: "/dashboard/users",
  },
  {
    key: "children",
    label: "Enfants",
    icon: Baby,
    gradient: "children",
    link: "/dashboard/children",
  },
  {
    key: "teachers",
    label: "Éducateurs",
    icon: GraduationCap,
    gradient: "teachers",
    link: "/dashboard/teachers",
  },
  {
    key: "classes",
    label: "Classes",
    icon: School,
    gradient: "classes",
    link: "/dashboard/classes",
  },
  {
    key: "schedules",
    label: "Planning",
    icon: CalendarCheck,
    gradient: "schedules",
    link: "/dashboard/planning",
  },
  {
    key: "meals",
    label: "Repas",
    icon: Utensils,
    gradient: "meals",
    link: "/dashboard/meals",
  },
  {
    key: "events",
    label: "Événements",
    icon: Calendar,
    gradient: "events",
    link: "/dashboard/events",
  },
];

export const quickActions = [
  {
    label: "Nouvel enfant",
    href: "/dashboard/children",
    icon: Baby,
    color: "from-pink-500 to-rose-600",
  },
  {
    label: "Nouvel événement",
    href: "/dashboard/events",
    icon: Calendar,
    color: "from-amber-500 to-orange-600",
  },
  {
    label: "Planning",
    href: "/dashboard/planning",
    icon: CalendarCheck,
    color: "from-emerald-500 to-teal-600",
  },
  {
    label: "Repas",
    href: "/dashboard/meals",
    icon: Utensils,
    color: "from-lime-500 to-green-600",
  },
];

export const eventsStats = [
  {
    type: "FIELD_TRIP",
    label: "Sortie",
    icon: Bus,
    iconColor: {
      dark: "text-orange-300",
      light: "text-orange-700",
    },
  },
  {
    type: "CELEBRATION",
    label: "Fête",
    icon: PartyPopper,
    iconColor: {
      dark: "text-purple-300",
      light: "text-purple-700",
    },
  },
  {
    type: "PERFORMANCE",
    label: "Spectacle",
    icon: Drama,
    iconColor: {
      dark: "text-amber-400",
      light: "text-stone-600",
    },
  },
  {
    type: "BIRTHDAY",
    label: "Anniversaire",
    icon: Cake,
    iconColor: {
      dark: "text-pink-400",
      light: "text-pink-600",
    },
  },
];

// functions
export const getCategoryIcon = (spec) => {
  switch (spec) {
    case "BEBE":
      return Baby;
    case "PETIT":
      return PiLego;
    case "MOYEN":
      return CgBoy;
    case "GRAND":
      return GraduationCap;
    default:
      return School;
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

export const getRationString = (assignments, capacity) => {
  const ratio = assignments / capacity;
  if (ratio == 0) return "EMPTY";
  if (ratio <= 0.25) return "QUARTER";
  if (ratio < 0.5 && ratio >= 0.25) return "HALF";
  if (ratio < 0.75 && ratio >= 0.5) return "THREE_QUARTER";
  if (ratio >= 0.75 && ratio <= 1) return "FULL";
};

// formatters
export const getAge = (birthDate) => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };
  return date.toLocaleDateString("fr-FR", options).replace(/\//g, "-");
};

export const formatBirthdayDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
};

export const getDaysUntil = (birthDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const birth = new Date(birthDate);

  // Set to this year's birthday
  const nextBirthday = new Date(
    today.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );
  nextBirthday.setHours(0, 0, 0, 0);

  // If birthday already passed this year, use next year
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  // Calculate days difference
  const diffTime = nextBirthday - today;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
};

// variants
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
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

export const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
  hover: {
    scale: 1.02,
    y: -5,
    transition: { duration: 0.2 },
  },
};
