import { CheckCircle, Crown, Shield, Users } from "lucide-react";
import { MdBlock } from "react-icons/md";

// design
export const userSectionColors = {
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
      active: "bg-emerald-100 text-emerald-800 border-emerald-200",
      inactive: "bg-red-100 text-red-800 border-red-200",
    },
    role: {
      SUPER_ADMIN: "bg-purple-100 text-purple-800 border-purple-400",
      ADMIN: "bg-blue-100 text-blue-800 border-blue-400",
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
      active: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      inactive: "bg-red-700/40 text-red-300 border-red-600",
    },
    role: {
      SUPER_ADMIN: "bg-purple-900/40 text-purple-300 border-purple-700",
      ADMIN: "bg-blue-900/40 text-blue-300 border-blue-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

export const createUserModalColors = {
  light: {
    bg: "bg-black/50",
    modal: "bg-pink-100 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
      error: "text-red-600",
      success: "text-emerald-600",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
      secondary:
        "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
      create:
        "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
    },
    input:
      "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
    inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
    inputSuccess:
      "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500",
    select:
      "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
    selectError: "border-red-400 focus:border-red-500 focus:ring-red-500",
    uploadArea: "border-gray-300 bg-gray-50 hover:bg-gray-100",
    radioGroup: "bg-white/50 border-gray-300",
    radioOption: "bg-white border-gray-300 hover:bg-gray-50",
    radioSelected: "bg-emerald-500 border-emerald-500 text-white",
  },
  dark: {
    bg: "bg-black/70",
    modal: "bg-gray-900/95 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
      error: "text-red-400",
      success: "text-emerald-400",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      secondary:
        "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
      create:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    inputError:
      "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
    inputSuccess:
      "border-emerald-500 focus:border-emerald-400 focus:ring-emerald-400 text-white",
    select:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    selectError:
      "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
    uploadArea: "border-gray-600 bg-gray-800/50 hover:bg-gray-700/50",
    radioGroup: "bg-gray-800/50 border-gray-600",
    radioOption: "bg-gray-700 border-gray-600 hover:bg-gray-600",
    radioSelected: "bg-emerald-600 border-emerald-500 text-white",
  },
};

export const updateUserModalColors = {
  light: {
    bg: "bg-black/50",
    modal: "bg-pink-100 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
      error: "text-red-600",
      success: "text-emerald-600",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
      secondary:
        "bg-pink-200 hover:bg-gray-50 text-gray-700 border border-pink-300",
      upload:
        "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white",
    },
    input:
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
    uploadArea: "border-gray-300 bg-gray-50 hover:bg-gray-100",
    uploadAreaActive: "border-emerald-500 bg-emerald-50",
  },
  dark: {
    bg: "bg-black/70",
    modal: "bg-gray-900/95 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
      error: "text-white",
      success: "text-emerald-400",
    },
    button: {
      primary:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      secondary:
        "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
      upload:
        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white",
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    inputError:
      "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
    uploadArea: "border-gray-600 bg-gray-800/50 hover:bg-gray-700/50",
    uploadAreaActive: "border-emerald-500 bg-emerald-900/30",
  },
};

export const updatePasswordModalColors = {
  light: {
    bg: "bg-black/50",
    modal: "bg-pink-100 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
      error: "text-red-600",
      success: "text-emerald-600",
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
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
    inputSuccess:
      "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500",
  },
  dark: {
    bg: "bg-black/70",
    modal: "bg-gray-900/95 backdrop-blur-xl",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-300",
      accent: "text-emerald-400",
      error: "text-white",
      success: "text-emerald-400",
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
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    inputError:
      "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
    inputSuccess:
      "border-emerald-500 focus:border-emerald-400 focus:ring-emerald-400 text-white",
  },
};

// objects
export const roleLabels = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Administrateur",
};

export const statusLabels = {
  active: "Actif",
  inactive: "Inactif",
};

// functions
export const getRoleIcon = (role) => {
  switch (role) {
    case "SUPER_ADMIN":
      return Crown;
    case "ADMIN":
      return Shield;
    default:
      return Users;
  }
};

export const getStatusIcon = (status) => {
  switch (status) {
    case true:
      return CheckCircle;
    case false:
      return MdBlock;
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

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};
