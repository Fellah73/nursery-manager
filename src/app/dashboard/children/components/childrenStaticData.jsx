import {
  Apple,
  Bean,
  Bug,
  Cat,
  ChevronRight,
  Crown,
  Dog,
  Droplets,
  Egg,
  Feather,
  Fish,
  Leaf,
  Mars,
  Milk,
  Nut,
  PaintRoller,
  Pill,
  Rows4,
  Scroll,
  Shrimp,
  SoapDispenserDroplet,
  Stethoscope,
  Tornado,
  Venus,
  Wheat,
  Zap,
} from "lucide-react";
import { GiPollenDust } from "react-icons/gi";
import { TbBrandPeanut } from "react-icons/tb";

// design
export const ChildrenSectionColors = {
  light: {
    bg: "bg-pink-200",
    card: "bg-pink-100 backdrop-blur-xl",
    border: "border-gray-200",
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      accent: "text-emerald-700",
      last: "text-pink-400",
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
    age: {
      2: "bg-emerald-100 text-emerald-800 border-emerald-200",
      3: "bg-amber-100 text-amber-800 border-amber-200",
      4: "bg-red-200 text-red-800 border-red-300",
      5: "bg-purple-100 text-purple-800 border-purple-200",
    },
    gender: {
      H: "bg-blue-100 text-blue-800 border-blue-400",
      F: "bg-pink-100 text-pink-800 border-pink-400",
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
      last: "text-gray-200",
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
    age: {
      2: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      3: "bg-blue-900/40 text-blue-300 border-blue-700",
      4: "bg-red-600/40 text-red-300 border-red-700",
      5: "bg-purple-900/40 text-purple-300 border-purple-700",
    },
    gender: {
      H: "bg-blue-900/40 text-blue-300 border-blue-700",
      F: "bg-pink-900/40 text-pink-300 border-pink-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

export const createChildModalColors = {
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

export const editChildContactModal = {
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
      save: "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
    },
    input:
      "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
    inputError: "border-red-400 focus:border-red-500 focus:ring-red-500",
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
      save: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    inputError:
      "border-red-500 focus:border-red-400 focus:ring-red-400 text-gray-200",
  },
};

export const editChildMedicalInfoColors = {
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
      save: "bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white",
      add: "bg-blue-500 hover:bg-blue-600 text-white",
      remove: "bg-red-500 hover:bg-red-600 text-white",
    },
    input:
      "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
    select:
      "bg-pink-50 border-pink-300 focus:border-emerald-500 focus:ring-emerald-500",
    itemCard: "bg-white/70 border-gray-200 hover:bg-white/90",
    itemCardMedical: "bg-red-50 border-red-200",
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
      save: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white",
      add: "bg-blue-600 hover:bg-blue-700 text-white",
      remove: "bg-red-600 hover:bg-red-700 text-white",
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    select:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-white",
    itemCard: "bg-gray-800/70 border-gray-600 hover:bg-gray-700/70",
    itemCardMedical: "bg-red-900/30 border-red-700",
  },
};

export const listInputColors = {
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
    },
    input:
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    itemTag: "bg-blue-100 border-blue-300 text-blue-800",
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
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    itemTag: "bg-blue-900/40 border-blue-700 text-blue-300",
  },
};

export const AllergySelectorColors = {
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
    },
    input:
      "bg-white/70 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500",
    allergyTag: "bg-red-100 border-red-300 text-red-800",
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
    },
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
    allergyTag: "bg-red-900/40 border-red-700 text-red-300",
  },
};

// objects
export const allergyData = {
  alimentaires: {
    label: "Allergies alimentaires",
    icon: Apple,
    color: "text-red-500",
    allergies: [
      { name: "Lait de vache", icon: Milk },
      { name: "Œufs", icon: Egg },
      { name: "Arachides", icon: TbBrandPeanut },
      { name: "Fruits à coque", icon: Nut },
      { name: "Poisson", icon: Fish },
      { name: "Fruits de mer / crustacés", icon: Shrimp },
      { name: "Soja", icon: Bean },
      { name: "Blé / gluten", icon: Wheat },
      { name: "Sésame", icon: Leaf },
    ],
  },
  respiratoires: {
    label: "Allergies respiratoires",
    icon: Tornado,
    color: "text-blue-500",
    allergies: [
      { name: "Pollen", icon: GiPollenDust },
      { name: "Acariens", icon: Bug },
      { name: "Moisissures", icon: Droplets },
      { name: "Poils de chat", icon: Cat },
      { name: "Poils de chien", icon: Dog },
      { name: "Plumes", icon: Feather },
    ],
  },
  medicaments: {
    label: "Allergies médicamenteuses",
    icon: Pill,
    color: "text-purple-500",
    allergies: [
      { name: "Pénicilline", icon: Stethoscope },
      { name: "Amoxicilline", icon: Stethoscope },
      { name: "Aspirine", icon: Pill },
      { name: "Ibuprofène", icon: Pill },
      { name: "Sulfamides", icon: Stethoscope },
    ],
  },
  contact: {
    label: "Allergies de contact / environnement",
    icon: Droplets,
    color: "text-green-500",
    allergies: [
      { name: "Latex", icon: Zap },
      { name: "Nickel", icon: Zap },
      { name: "Savons / gels douche parfumés", icon: SoapDispenserDroplet },
      { name: "Peintures", icon: PaintRoller },
    ],
  },
};

export const roleLabels = {
  H: "Garçon",
  F: "Fille",
};

export const actionButtons = [{ icon: ChevronRight, title: "Détails" }];

export const suggestions = {
  Information: ["Asthme", "TDAH", "Épilepsie", "Bronchite"],
  Besoins: [
    "pompe à insuline",
    "régime alimentaire sans gluten",
    "utilisation de lunettes",
  ],
  Notes: ["aime danser", "préférences alimentaires", "activités favorites"],
};

export const mockChildData = {
  id: "1",
  full_name: "Child Child",
  birth_date: "2020-01-01",
  gender: "H",
  age: 5,
  profile_picture:
    "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/dc637dc0-26b6-4df1-9ce0-e656842a78f5.png",
  address: "Unknown Street",
  city: "Unknown City",
  emergency_contact: "Dad",
  emergency_phone: "+1 (555) 123-4567",
  secondary_emergency_contact: "Mom",
  secondary_emergency_phone: "+1 (555) 987-6543",
  class_group: "None",
  blood_type: "A+",
  medical_info: "None",
  allergies: "None",
  special_needs: "None",
  vaccination_status: "UNKNOWN",
  notes: [],
};

// functions
export const getGenderIcon = (gender) => {
  switch (gender) {
    case "H":
      return Mars;
    case "F":
      return Venus;
    default:
      return Crown;
  }
};

export const getModalConfig = (type) => {
  switch (type) {
    case "notes":
      return {
        title: "Modifier les Notes",
        icon: <Scroll className="w-6 h-6 text-fuchsia-600" />,
        placeholder: "Ajouter une note...",
        emptyMessage: "Aucune note ajoutée",
      };
    case "special_needs":
      return {
        title: "Modifier les Besoins Spéciaux",
        icon: <Rows4 className="w-6 h-6 text-emerald-600" />,
        placeholder: "Ajouter un besoin spécial...",
        emptyMessage: "Aucun besoin spécial spécifié",
      };
    case "medical_info":
      return {
        title: "Modifier les Maladies",
        icon: <Stethoscope className="w-6 h-6 text-violet-600" />,
        placeholder: "Ajouter une allergie/maladie...",
        emptyMessage: "Aucune allergie/maladie répertoriée",
      };
    default:
      return {
        title: "Modifier les Informations",
        icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
        placeholder: "Ajouter une information...",
        emptyMessage: "Aucune information",
      };
  }
};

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

export const getIconBackground = (type, theme) => {
  if (type === "notes") {
    return theme === "dark"
      ? "bg-fuchsia-900/40 border-fuchsia-700"
      : "bg-fuchsia-100 border-fuchsia-200";
  } else if (type === "special_needs") {
    return theme === "dark"
      ? "bg-emerald-900/40 border-emerald-700"
      : "bg-emerald-100 border-emerald-200";
  } else if (type === "medical_info") {
    return theme === "dark"
      ? "bg-violet-900/40 border-violet-700"
      : "bg-violet-100 border-violet-200";
  }
  return theme === "dark"
    ? "bg-blue-900/40 border-blue-700"
    : "bg-blue-100 border-blue-200";
};

// formatters
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };
  return date.toLocaleDateString("fr-FR", options).replace(/\//g, "-");
};

export const formatDate2 = (dateString) => {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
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
