import { Bed, CakeSlice, Coffee, Timer, User, Utensils } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";
import { MdLanguage } from "react-icons/md";

// design
export const settingsColors = {
  light: {
    bg: "bg-pink-200",
    page: "bg-gradient-to-br from-pink-200/60 via-pink-100/60 to-white",
    card: "bg-white/80 backdrop-blur-xl border border-gray-200",
    cardInner: "bg-pink-200/60 border border-pink-100",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-500",
      accent: "text-emerald-700",
    },
    input:
      "bg-pink-100 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500/20 text-gray-800 placeholder-gray-400",
    label: "text-gray-700 font-semibold",
    button: {
      primary:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-200",
      secondary:
        "bg-pink-100 hover:bg-pink-200 text-gray-700 border border-pink-300",
      danger:
        "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white",
    },
    sectionHeader: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
    timelineSlot: {
      BREAKFAST: "bg-amber-400",
      LUNCH: "bg-emerald-500",
      SNACK: "bg-orange-400",
      NAP: "bg-indigo-400",
      OPEN: "bg-pink-300",
      CLOSE: "bg-gray-300",
      FREE: "bg-gray-100 border border-dashed border-gray-300",
    },
    social: {
      FACEBOOK: "bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200",
      INSTAGRAM: "bg-pink-100 text-pink-700 border-pink-300 hover:bg-pink-200",
      TIKTOK:
        "bg-neutral-300 text-neutral-700 border-neutral-300 hover:bg-neutral-400",
      TWITTER: "bg-sky-100 text-sky-700 border-sky-300 hover:bg-sky-200",
      YOUTUBE: "bg-red-100 text-red-700 border-red-300 hover:bg-red-200",
      WEBSITE: "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200",
      LINKEDIN: "bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200",
    },
  },
  dark: {
    bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
    page: "bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800",
    card: "bg-gray-800/60 backdrop-blur-xl border border-gray-700",
    cardInner: "bg-gray-700/40 border border-gray-600",
    border: "border-gray-700",
    text: {
      primary: "text-gray-100",
      secondary: "text-gray-400",
      accent: "text-emerald-400",
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500/20 text-gray-100 placeholder-gray-500",
    label: "text-gray-300 font-semibold",
    button: {
      primary:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-900/50",
      secondary:
        "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600",
      danger:
        "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white",
    },
    sectionHeader: "bg-gradient-to-r from-emerald-700 to-teal-700 text-white",
    timelineSlot: {
      BREAKFAST: "bg-amber-500",
      LUNCH: "bg-emerald-600",
      SNACK: "bg-orange-500",
      NAP: "bg-indigo-500",
      OPEN: "bg-pink-500",
      CLOSE: "bg-gray-600",
      FREE: "bg-gray-700/50 border border-dashed border-gray-600",
    },
    social: {
      FACEBOOK:
        "bg-blue-900/40 text-blue-300 border-blue-700 hover:bg-blue-800/50",
      INSTAGRAM:
        "bg-pink-900/40 text-pink-300 border-pink-700 hover:bg-pink-800/50",
      TIKTOK:
        "bg-neutral-800/40 text-neutral-300 border-neutral-600 hover:bg-neutral-700/50",
      TWITTER: "bg-sky-900/40 text-sky-300 border-sky-700 hover:bg-sky-800/50",
      YOUTUBE: "bg-red-900/40 text-red-300 border-red-700 hover:bg-red-800/50",
      WEBSITE:
        "bg-gray-700/40 text-gray-300 border-gray-600 hover:bg-gray-600/50",
      LINKEDIN:
        "bg-blue-900/40 text-blue-300 border-blue-700 hover:bg-blue-800/50",
    },
  },
};

export const SLOTS_COLORS = {
  light: {
    SLOT_M1: { bar: "bg-blue-300", text: "text-blue-900", label: "Slot 1" },
    SLOT_M2: { bar: "bg-blue-400", text: "text-blue-950", label: "Slot 2" },
    SLOT_M3: { bar: "bg-blue-500", text: "text-white", label: "Slot 3" },
    SLOT_A1: { bar: "bg-indigo-300", text: "text-indigo-900", label: "Slot 4" },
    SLOT_A2: { bar: "bg-indigo-400", text: "text-indigo-950", label: "Slot 5" },
    INTERVAL: {
      bar: "bg-slate-200",
      text: "text-slate-500",
      label: "Intervalle",
    },
    BREAKFAST: {
      bar: "bg-amber-300",
      text: "text-amber-900",
      label: "Petit-déj.",
    },
    LUNCH: {
      bar: "bg-emerald-400",
      text: "text-emerald-950",
      label: "Déjeuner",
    },
    SNACK: { bar: "bg-orange-300", text: "text-orange-900", label: "Goûter" },
    NAP: { bar: "bg-violet-300", text: "text-violet-900", label: "Sieste" },
    OPEN: { bar: "bg-pink-200", text: "text-pink-800", label: "Ouverture" },
    CLOSE: { bar: "bg-gray-200", text: "text-gray-600", label: "Fermeture" },
  },
  dark: {
    SLOT_M1: { bar: "bg-blue-500", text: "text-white", label: "Slot 1" },
    SLOT_M2: { bar: "bg-blue-600", text: "text-white", label: "Slot 2" },
    SLOT_M3: { bar: "bg-blue-700", text: "text-blue-100", label: "Slot 3" },
    SLOT_A1: { bar: "bg-indigo-500", text: "text-white", label: "Slot 4" },
    SLOT_A2: { bar: "bg-indigo-600", text: "text-indigo-100", label: "Slot 5" },
    INTERVAL: {
      bar: "bg-slate-600",
      text: "text-slate-300",
      label: "Intervalle",
    },
    BREAKFAST: {
      bar: "bg-amber-500",
      text: "text-amber-800",
      label: "Petit-déj.",
    },
    LUNCH: { bar: "bg-emerald-600", text: "text-white", label: "Déjeuner" },
    SNACK: { bar: "bg-orange-300", text: "text-orange-950", label: "Goûter" },
    NAP: { bar: "bg-violet-500", text: "text-white", label: "Sieste" },
    OPEN: { bar: "bg-pink-700", text: "text-pink-100", label: "Ouverture" },
    CLOSE: { bar: "bg-gray-600", text: "text-gray-200", label: "Fermeture" },
  },
};

// specific objects
export const navigationTabs = [
  {
    id: "schedule",
    label: "Horaire",
    icon: Timer,
    description: "Paramètres généraux de la crèche",
  },
  {
    id: "profile",
    label: "Profil",
    icon: User,
    description: "Profil de la créche",
  },
];

export const socialNetworks = [
  {
    key: "FACEBOOK",
    integrationKey: "facebook",
    label: "Facebook",
    icon: FaFacebook,
    placeholder: "https://facebook.com/votre-creche",
    color: "text-blue-500",
  },
  {
    key: "INSTAGRAM",
    integrationKey: 'instagram',
    label: "Instagram",
    icon: FaInstagram,
    placeholder: "https://instagram.com/votre-creche",
    color: "text-pink-500",
  },
  {
    key: "TIKTOK",
    integrationKey: 'tiktok',
    label: "TikTok",
    icon: FaTiktok,
    placeholder: "https://tiktok.com/@votre-creche",
    color: "text-neutral-500",
  },
  {
    key: "TWITTER",
    integrationKey: 'twitter',
    label: "Twitter / X",
    icon: FaXTwitter,
    placeholder: "https://x.com/votre-creche",
    color: "text-sky-500",
  },
  {
    key: "YOUTUBE",
    integrationKey: 'youtube',
    label: "YouTube",
    icon: FaYoutube,
    placeholder: "https://youtube.com/@votre-creche",
    color: "text-red-500",
  },
  {
    key: "LINKEDIN",
    integrationKey: 'linkedin',
    label: "LinkedIn",
    icon: FaLinkedin,
    placeholder: "https://linkedin.com/company/votre-creche",
    color: "text-blue-700",
  },
  {
    key: "WEBSITE",
    integrationKey: 'website',
    label: "Site Web",
    icon: MdLanguage,
    placeholder: "https://votre-creche.com",
    color: "text-gray-500",
  },
];

export const mealSlots = [
  {
    key: "breakfastDuration",
    label: "Petit-déj",
    icon: Coffee,
    color: "BREAKFAST",
  },
  {
    key: "lunchDuration",
    label: "Déjeuner",
    icon: Utensils,
    color: "LUNCH",
  },
  {
    key: "napDuration",
    label: "Sieste",
    icon: Bed,
    color: "NAP",
  },
  {
    key: "snackDuration",
    label: "Goûter",
    icon: CakeSlice,
    color: "SNACK",
  },
];

// variants
export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};
