import { Crown, UserCheck } from "lucide-react";
import { PiStudentBold } from "react-icons/pi";
import { RiParentFill } from "react-icons/ri";

// design
export const headerColors = {
  light: {
    title: "bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500",
    description: "bg-gradient-to-r from-gray-700 to-gray-500",
    bg: "bg-pink-100",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
    },
    card: "bg-white/90 backdrop-blur-xl",
    button: {
      primary:
        "bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100",
      secondary:
        "bg-gradient-to-r from-gray-100 to-slate-100 hover:from-gray-200 hover:to-slate-200",
    },
    clock: {
      bg: "bg-gradient-to-br from-emerald-50 to-teal-50",
      border: "border-emerald-200",
      time: "text-emerald-800",
      date: "text-emerald-600",
      icon: "text-emerald-500",
    },
    dropdown: {
      bg: "bg-white/95 backdrop-blur-xl",
      border: "border-gray-200",
      hover: "hover:bg-emerald-50/80",
      hoverLogout: "hover:bg-red-50/80",
    },
  },
  dark: {
    title: "bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300",
    description: "bg-gradient-to-r from-gray-300 to-gray-400",
    bg: "bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
    },
    card: "bg-gray-800/90 backdrop-blur-xl",
    button: {
      primary:
        "bg-gradient-to-r from-emerald-900/50 to-teal-900/50 hover:from-emerald-800/60 hover:to-teal-800/60",
      secondary:
        "bg-gradient-to-r from-gray-700/50 to-slate-700/50 hover:from-gray-600/60 hover:to-slate-600/60",
    },
    clock: {
      bg: "bg-gradient-to-br from-gray-800/80 to-slate-800/80",
      border: "border-gray-600",
      time: "text-emerald-300",
      date: "text-emerald-400",
      icon: "text-emerald-400",
    },
    dropdown: {
      bg: "bg-gray-800/95 backdrop-blur-xl",
      border: "border-gray-600",
      hover: "hover:bg-emerald-900/30",
      hoverLogout: "hover:bg-red-900/30",
    },
  },
};

// objects
export const getRoleIcon = (role) => {
  switch (role) {
    case "SUPER_ADMIN":
      return <Crown className="w-4 h-4" fill="currentColor" />;
    case "ADMIN":
      return <Crown className="w-4 h-4" fill="currentColor" />;
    case "TEACHER":
      return <PiStudentBold className="w-4 h-4" fill="currentColor" />;
    case "PARENT":
      return <RiParentFill className="w-4 h-4" fill="currentColor" />;
    default:
      return <UserCheck className="w-4 h-4" fill="currentColor" />;
  }
};
