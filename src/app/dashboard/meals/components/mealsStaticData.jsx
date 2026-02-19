import {
  Baby,
  Beaker,
  Bean,
  ChefHat,
  Coffee,
  Cookie,
  CookieIcon,
  Egg,
  FishSymbol,
  GraduationCap,
  IceCreamBowl,
  Leaf,
  Milk,
  Nut,
  Pen,
  Puzzle,
  Salad,
  Shrimp,
  Soup,
  UtensilsCrossed,
  Wheat,
} from "lucide-react";
import { PiLego } from "react-icons/pi";
import { TbBrandPeanut } from "react-icons/tb";

// design
export const mealsSectionColors = {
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
    in_care: {
      little: "bg-yellow-200 text-yellow-800 border-yellow-500",
      lot: "bg-green-100 text-green-800 border-green-200",
      empty: "bg-slate-100 text-slate-800 border-slate-200",
    },
    spec: {
      PETIT: "bg-indigo-100 text-indigo-800 border-indigo-300",
      BEBE: "bg-amber-100 text-amber-800 border-amber-300",
      MOYEN: "bg-emerald-100 text-emerald-800 border-emerald-300",
      GRAND: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300",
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
    in_care: {
      little: "bg-yellow-500/40 text-yellow-300 border-yellow-700",
      lot: "bg-green-700/40 text-green-300 border-green-600",
      empty: "bg-gray-700/40 text-gray-300 border-gray-600",
    },
    spec: {
      PETIT: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
      BEBE: "bg-amber-900/40 text-amber-300 border-amber-700",
      MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

export const categoryColors = {
  BEBE: {
    light: {
      gradient: "bg-gradient-to-br from-yellow-400 via-amber-300 to-orange-500",
      progress: "bg-yellow-200/50",
      progressFill: "bg-gradient-to-r from-yellow-500 to-amber-600",
      iconBg: "bg-yellow-500/20",
      iconColor: "text-yellow-700",
      nameColor: "text-yellow-800",
    },
    dark: {
      gradient: "bg-gradient-to-br from-yellow-500 via-amber-600 to-orange-600",
      progress: "bg-yellow-800/30",
      progressFill: "bg-gradient-to-r from-yellow-400 to-amber-500",
      iconBg: "bg-yellow-500/30",
      iconColor: "text-yellow-300",
      nameColor: "text-yellow-200",
    },
  },
  PETIT: {
    light: {
      gradient: "bg-gradient-to-br from-blue-400 via-indigo-400 to-blue-600",
      progress: "bg-blue-200/50",
      progressFill: "bg-gradient-to-r from-blue-500 to-indigo-600",
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-700",
      nameColor: "text-blue-800",
    },
    dark: {
      gradient: "bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-600",
      progress: "bg-blue-800/30",
      progressFill: "bg-gradient-to-r from-blue-400 to-indigo-500",
      iconBg: "bg-blue-500/30",
      iconColor: "text-blue-300",
      nameColor: "text-blue-200",
    },
  },
  MOYEN: {
    light: {
      gradient: "bg-gradient-to-br from-green-400 via-emerald-400 to-teal-500",
      progress: "bg-green-200/50",
      progressFill: "bg-gradient-to-r from-green-500 to-emerald-600",
      iconBg: "bg-green-500/20",
      iconColor: "text-green-700",
      nameColor: "text-green-800",
    },
    dark: {
      gradient: "bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600",
      progress: "bg-green-800/30",
      progressFill: "bg-gradient-to-r from-green-400 to-emerald-500",
      iconBg: "bg-green-500/30",
      iconColor: "text-green-300",
      nameColor: "text-green-200",
    },
  },
  GRAND: {
    light: {
      gradient: "bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-500",
      progress: "bg-pink-200/50",
      progressFill: "bg-gradient-to-r from-pink-500 to-purple-600",
      iconBg: "bg-pink-500/20",
      iconColor: "text-pink-700",
      nameColor: "text-pink-800",
    },
    dark: {
      gradient: "bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-600",
      progress: "bg-pink-800/30",
      progressFill: "bg-gradient-to-r from-pink-400 to-purple-500",
      iconBg: "bg-pink-500/30",
      iconColor: "text-pink-300",
      nameColor: "text-pink-200",
    },
  },
};

export const mealColors = {
  Breakfast: {
    light: "bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400",
    dark: "bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500",
    accent: "from-orange-500 to-amber-600",
  },
  Lunch: {
    light: "bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400",
    dark: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500",
    accent: "from-cyan-500 to-emerald-600",
  },
  Gouter: {
    light: "bg-gradient-to-br from-violet-400 via-purple-400 to-pink-400",
    dark: "bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500",
    accent: "from-violet-500 to-pink-600",
  },
};

// objects
export const allergyIcons = {
  "Lait de vache": Milk,
  Œufs: Egg,
  Arachides: TbBrandPeanut,
  "Fruits à coque": Nut,
  Poisson: FishSymbol,
  "Fruits de mer / crustacés": Shrimp,
  Soja: Bean,
  "Blé / gluten": Wheat,
  Sésame: Leaf,
};

export const mealTypes = [
  {
    id: "Breakfast",
    name: "Petit-déjeuner",
    icon: Coffee,
    time: "08:00-08:30",
  },
  {
    id: "Lunch",
    name: "Déjeuner",
    icon: UtensilsCrossed,
    time: "12:00-13:30",
  },
  { id: "Gouter", name: "Goûter", icon: CookieIcon, time: "17:30-17:45" },
];

export const dayLabels = {
  SUNDAY: "Dimanche",
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
};

export const suggestions = {
  drink: [
    "Eau plate",
    "Jus d'orange frais",
    "Lait entier",
    "Tisane de camomille",
    "Jus de pomme",
    "Eau pétillante",
    "Lait d'amande",
    "Chocolat chaud",
  ],
  snack: [
    "Biscuits maison",
    "Fruits de saison",
    "Yaourt nature",
    "Pain grillé",
    "Compote de pommes",
    "Madeleine",
    "Crackers",
    "Fromage blanc",
  ],
  starter: [
    "Salade verte",
    "Velouté de légumes",
    "Crudités variées",
    "Potage de carottes",
    "Salade de tomates",
    "Soupe de courge",
    "Radis beurre",
    "Gaspacho",
  ],
  main_course: [
    "Poulet rôti",
    "Poisson grillé",
    "Bœuf bourguignon",
    "Pâtes bolognaise",
    "Riz aux légumes",
    "Omelette nature",
    "Saumon vapeur",
    "Curry de légumes",
  ],
  side_dish: [
    "Haricots verts",
    "Purée de pommes de terre",
    "Riz basmati",
    "Ratatouille",
    "Épinards à la crème",
    "Carottes Vichy",
    "Courgettes sautées",
    "Brocolis vapeur",
  ],
  dessert: [
    "Compote de poires",
    "Yaourt aux fruits",
    "Flan vanille",
    "Fruit frais",
    "Gâteau au chocolat",
    "Mousse au chocolat",
    "Tarte aux pommes",
    "Crème caramel",
  ],
};

export const mealTypeIcons = {
  Breakfast: Coffee,
  Lunch: UtensilsCrossed,
  Gouter: Cookie,
};

export const mealComponentIcons = {
  drink: Beaker,
  snack: Cookie,
  starter: Soup,
  main_course: ChefHat,
  side_dish: Salad,
  dessert: IceCreamBowl,
};

export const componentLabels = {
  drink: "Boisson",
  snack: "Collation",
  starter: "Entrée",
  main_course: "Plat principal",
  side_dish: "Accompagnement",
  dessert: "Dessert",
};

export const categoryDescriptions = {
  BEBE: "Pour les tout-petits de 6 mois à 2 ans. Menus adaptés aux besoins nutritionnels des bébés.",
  PETIT:
    "Pour les enfants de 2 à 4 ans. Repas équilibrés et savoureux pour les petits explorateurs.",
  MOYEN:
    "Pour les enfants de 4 à 6 ans. Menus variés pour développer le goût et l'autonomie.",
  GRAND:
    "Pour les enfants de 6 ans et plus. Repas complets pour soutenir leur croissance active.",
};

export const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

export const categoryOrder = ["BEBE", "PETIT", "MOYEN", "GRAND"];

// functions
export const getClassCategoryIcon = (spec) => {
  switch (spec) {
    case "BEBE":
      return Baby;
    case "PETIT":
      return Puzzle;
    case "MOYEN":
      return PiLego;
    case "GRAND":
      return GraduationCap;
    default:
      return Pen;
  }
};

export const getCategoryIcon = (categoryName) => {
  switch (categoryName) {
    case "BEBE":
      return Baby;
    case "PETIT":
      return Puzzle;
    case "MOYEN":
      return PiLego;
    case "GRAND":
      return GraduationCap;
    default:
      return Baby;
  }
};

export const convertDateFormat = (dateString) => {
  if (!dateString) return dateString;

  // Check if the date is already in yyyy-mm-dd format
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }

  // Check if the date is in dd/mm/yyyy format
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
    const [day, month, year] = dateString.split("/");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return dateString; // Return original if format is not recognized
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

export const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export const imageVariants = {
  hidden: { scale: 1.1, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.3 },
  },
};

export const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.2 },
  },
};

export const buttonVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: 0.7 + i * 0.1,
      ease: "easeOut",
    },
  }),
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 },
  },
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

export const modalVariants2 = {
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
