import { Crown, Shield, User } from "lucide-react";
import { RiParentFill } from "react-icons/ri";

// desing
export const profileColors = {
  light: {
    bg: "bg-pink-200",
    card: "bg-pink-100/80 backdrop-blur-xl",
    border: "border-pink-300",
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
    },
    input:
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 text-gray-800",
    inputError:
      "bg-white/70 border-red-500 focus:border-red-500 focus:ring-red-500 text-gray-800",
    hover: "hover:shadow-xl hover:shadow-emerald-100/50",
    success: "bg-emerald-100 text-emerald-800 border-emerald-200",
    error: "bg-red-100 text-red-800 border-red-200",
  },
  dark: {
    bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
    card: "bg-gray-900/60 backdrop-blur-xl",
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
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    inputError:
      "bg-gray-700/50 border-red-500 focus:border-red-500 focus:ring-red-500 text-gray-100",
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    success: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
    error: "bg-red-900/40 text-red-300 border-red-700",
  },
};

// functions
export const getRoleIcon = (role) => {
  switch (role) {
    case "SUPER_ADMIN":
      return Crown;
    case "ADMIN":
      return Shield;
    case "PARENT":
      return RiParentFill;
    default:
      return User;
  }
};

export const getRoleLabel = (role) => {
  switch (role) {
    case "SUPER_ADMIN":
      return "Super Admin";
    case "ADMIN":
      return "Admin";
    case "PARENT":
      return "Parent";
    default:
      return "Utilisateur";
  }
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
