import { Baby, Users } from "lucide-react";
import { FaChalkboardTeacher } from "react-icons/fa";
import {
  FaCrown,
  FaGraduationCap,
  FaHeart,
  FaUsers,
  FaUserShield,
} from "react-icons/fa6";

// design
export const childrenSectionColors = {
  light: {
    bg: "bg-pink-200",
    card: "bg-white/90 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    gradient: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "from-pink-500 to-rose-500",
      tertiary: "from-purple-500 to-indigo-500",
    },
    hover: "hover:shadow-xl",
    progressBg: "bg-gray-200",
  },
  dark: {
    bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
    card: "bg-gray-800/90 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
    },
    gradient: {
      primary: "from-emerald-400 to-teal-400",
      secondary: "from-pink-400 to-rose-400",
      tertiary: "from-purple-400 to-indigo-400",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    progressBg: "bg-gray-700",
  },
};

export const AgeDistributionColors = {
  light: {
    bg: "bg-pink-50",
    card: "bg-pink-100 backdrop-blur-xl",
    border: "border-pink-300",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    hover: "hover:shadow-xl hover:shadow-emerald-100/50",
    gradient: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "from-gray-100 to-gray-200",
    },
    progressBg: "bg-gray-200/50",
    categoryBg: "bg-gradient-to-r from-gray-50/80 to-slate-50/80",
    categoryBorder: "border-gray-200/50",
  },
  dark: {
    bg: "bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900",
    card: "bg-gray-800/95 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
    },
    hover: "hover:shadow-xl hover:shadow-emerald-900/50",
    gradient: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "from-gray-700 to-gray-800",
    },
    progressBg: "bg-gray-700/50",
    categoryBg: "bg-gradient-to-r from-gray-800/50 to-slate-800/50",
    categoryBorder: "border-gray-600/30",
  },
};

export const EnhancedChildrenColors = {
  light: {
    bg: "bg-pink-50",
    card: "bg-pink-100 backdrop-blur-xl",
    border: "border-pink-300",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    hover: "hover:shadow-xl hover:shadow-emerald-100/50",
    gradient: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "from-gray-100 to-gray-200",
    },
    sections: {
      boys: {
        bg: "bg-gradient-to-r from-blue-50/80 to-cyan-50/80 backdrop-blur-sm",
        border: "border-blue-200/50",
        icon: "from-blue-500 to-cyan-500",
        text: "text-blue-600",
        badge: "bg-blue-100/80",
      },
      girls: {
        bg: "bg-gradient-to-r from-pink-50/80 to-rose-50/80 backdrop-blur-sm",
        border: "border-pink-200/50",
        icon: "from-pink-400 to-rose-400",
        text: "text-pink-600",
        badge: "bg-pink-100/80",
      },
    },
  },
  dark: {
    bg: "bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900",
    card: "bg-gray-800/95 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
    },
    hover: "hover:shadow-xl hover:shadow-emerald-900/50",
    gradient: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "from-gray-700 to-gray-800",
    },
    sections: {
      boys: {
        bg: "bg-gradient-to-r from-blue-900/40 to-cyan-900/40 backdrop-blur-sm",
        border: "border-blue-400/30",
        icon: "from-blue-400 to-cyan-400",
        text: "text-blue-300",
        badge: "bg-blue-900/60",
      },
      girls: {
        bg: "bg-gradient-to-r from-pink-900/40 to-rose-900/40 backdrop-blur-sm",
        border: "border-pink-400/30",
        icon: "from-pink-400 to-rose-400",
        text: "text-pink-300",
        badge: "bg-pink-900/60",
      },
    },
  },
};

export const staffColors = {
  light: {
    bg: "bg-pink-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
    },
  },
  dark: {
    bg: "bg-gradient-to-br from-gray-900 to-slate-900",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
    },
  },
};

export const navbarColors = {
  light: {
    bg: "bg-pink-50",
    card: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    navbar: "bg-white border-gray-200",
    hover: "hover:bg-gray-300",
  },
  dark: {
    bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
    card: "bg-gray-800",
    border: "border-gray-200",
    text: {
      primary: "text-gray-200",
      secondary: "text-black",
      accent: "text-emerald-400",
    },
    navbar: "bg-gray-800  border-gray-600",
    hover: "hover:bg-gray-300/80",
  },
};

export const navbarSectionColors = {
  emerald: {
    light: {
      bg: "from-emerald-500 to-teal-500",
      hover: "from-emerald-600 to-teal-600",
      text: "text-emerald-600",
      border: "border-emerald-200",
      bgLight: "bg-emerald-50",
    },
    dark: {
      bg: "from-emerald-400 to-teal-400",
      hover: "from-emerald-500 to-teal-500",
      text: "text-emerald-600",
      border: "border-emerald-400",
      bgLight: "bg-emerald-900",
    },
  },
  orange: {
    light: {
      bg: "from-orange-500 to-amber-500",
      hover: "from-orange-600 to-amber-600",
      text: "text-orange-700",
      border: "border-orange-200",
      bgLight: "bg-orange-50",
    },
    dark: {
      bg: "from-orange-500 to-amber-500",
      hover: "from-orange-500 to-amber-500",
      text: "text-orange-600",
      border: "border-orange-600",
      bgLight: "bg-orange-100",
    },
  },
  purple: {
    light: {
      bg: "from-purple-500 to-pink-500",
      hover: "from-purple-600 to-pink-600",
      text: "text-purple-600",
      border: "border-purple-200",
      bgLight: "bg-purple-50",
    },
    dark: {
      bg: "from-purple-600 to-pink-600",
      hover: "from-purple-500 to-pink-500",
      text: "text-purple-200",
      border: "border-purple-600",
      bgLight: "bg-purple-900",
    },
  },
};

// objects
export const staffCards = [
  {
    id: "admins",
    title: "Administrateurs",
    image: "/dashboard/overview/admin.png",
    mainIcon: FaUserShield,
    decorativeIcons: [FaCrown, FaUserShield],
    colors: {
      light: {
        card: "bg-gradient-to-br from-pink-100 to-pink-100",
        border: "border-pink-50",
        accent: "text-pink-600",
        iconBg: "bg-gradient-to-r from-pink-400 to-pink-300",
        countBg: "bg-pink-400/10",
        decorative: "text-pink-300/30",
      },
      dark: {
        card: "bg-gradient-to-br from-pink-500/20 to-pink-900/20",
        border: "border-pink-500/30",
        accent: "text-pink-400",
        iconBg: "bg-gradient-to-r from-pink-600 to-pink-500",
        countBg: "bg-pink-500/20",
        decorative: "text-pink-400/20",
      },
    },
    delay: 0.1,
  },
  {
    id: "teachers",
    title: "Enseignants",
    image: "/dashboard/overview/teacher.png",
    mainIcon: FaChalkboardTeacher,
    decorativeIcons: [FaGraduationCap, FaChalkboardTeacher],
    colors: {
      light: {
        card: "bg-gradient-to-br from-emerald-100 to-emerald-100",
        border: "border-emerald-200",
        accent: "text-emerald-600",
        iconBg: "bg-gradient-to-r from-emerald-500 to-emerald-500",
        countBg: "bg-emerald-500/10",
        decorative: "text-emerald-300/30",
      },
      dark: {
        card: "bg-gradient-to-br from-emerald-900/20 to-emerald-900/20",
        border: "border-emerald-500/30",
        accent: "text-emerald-400",
        iconBg: "bg-gradient-to-r from-emerald-600 to-emerald-600",
        countBg: "bg-emerald-500/20",
        decorative: "text-emerald-400/20",
      },
    },
    delay: 0.3,
  },
  {
    id: "parents",
    title: "Parents",
    image: "/dashboard/overview/parent.png",
    mainIcon: FaUsers,
    decorativeIcons: [FaHeart, FaUsers],
    colors: {
      light: {
        card: "bg-gradient-to-br from-blue-100 to-cyan-100",
        border: "border-blue-200",
        accent: "text-blue-600",
        iconBg: "bg-gradient-to-r from-blue-500 to-cyan-500",
        countBg: "bg-blue-500/10",
        decorative: "text-blue-300/30",
      },
      dark: {
        card: "bg-gradient-to-br from-blue-900/20 to-cyan-900/20",
        border: "border-blue-500/30",
        accent: "text-blue-400",
        iconBg: "bg-gradient-to-r from-blue-600 to-cyan-600",
        countBg: "bg-blue-500/20",
        decorative: "text-blue-400/20",
      },
    },
    delay: 0.5,
  },
];

export const sections = [
  {
    id: "enfants",
    label: "Enfants",
    href: "#enfants",
    icon: Baby,
    color: "emerald",
    description: "Gestion des enfants",
  },
  {
    id: "staff",
    label: "Staff",
    href: "#staff",
    icon: Users,
    color: "purple",
    description: "Équipe éducative",
  },
];
