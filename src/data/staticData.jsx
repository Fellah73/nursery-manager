import {
  Apple,
  Baby,
  Bean,
  Book,
  BookOpen,
  Brush,
  Bug,
  CalendarCheck,
  CalendarClock,
  Cat,
  CircleUserRound,
  Coffee,
  CookieIcon,
  Dog,
  Droplets,
  Egg,
  Feather,
  Fish,
  FishSymbol,
  Gamepad2,
  GraduationCap,
  Heart,
  Home,
  Leaf,
  Library,
  MicVocal,
  Milk,
  Music,
  Nut,
  PaintRoller,
  Palette,
  Pill,
  Puzzle,
  School,
  Settings,
  Shrimp,
  SoapDispenserDroplet,
  Stethoscope,
  Timer,
  Tornado,
  TreePine,
  User,
  Users,
  Utensils,
  UtensilsCrossed,
  Volleyball,
  Wheat,
  Zap,
} from "lucide-react";
import { BsCalendar3WeekFill, BsFillCalendarEventFill } from "react-icons/bs";
import { CgBoy } from "react-icons/cg";
import { FaGraduationCap } from "react-icons/fa";
import { FaHandPointer } from "react-icons/fa6";
import { GiPollenDust } from "react-icons/gi";
import { MdOutlineForest, MdStadium } from "react-icons/md";
import { PiLego } from "react-icons/pi";
import { TbBrandPeanut } from "react-icons/tb";

export const sidebarItems = [
  {
    id: "dashboard",
    label: "Aperçu",
    icon: Home,
    href: "/dashboard",
  },
  {
    id: "users",
    label: "Utilisateurs",
    icon: Users,
    href: "/dashboard/users",
  },
  {
    id: "profil",
    label: "Mon Profil",
    icon: CircleUserRound,
    href: "/dashboard/profile",
  },
  {
    id: "enfants",
    label: "Enfants",
    icon: Baby,
    href: "/dashboard/children",
  },
  {
    id: "teachers",
    label: "Éducateurs",
    icon: GraduationCap,
    href: "/dashboard/teachers",
  },
  {
    id: "classes",
    label: "Classes",
    icon: School,
    href: "/dashboard/classes",
  },
  {
    id: "planning",
    label: "Planning",
    icon: CalendarCheck,
    href: "/dashboard/planning",
    subItems: [
      {
        id: "daily",
        label: "Hebdomadaire",
        href: "/dashboard/planning",
        icon: BsCalendar3WeekFill,
      },
      {
        id: "programme",
        label: "Programmation",
        href: "/dashboard/planning/programme",
        icon: Timer,
      },
    ],
  },
  {
    id: "repas",
    label: "Repas",
    icon: Utensils,
    href: "/dashboard/meals",
    subItems: [
      {
        id: "menu",
        label: "Hebdomadaire",
        href: "/dashboard/meals",
        icon: UtensilsCrossed,
      },
      {
        id: "programmed",
        label: "Programmation",
        href: "/dashboard/meals/programmed",
        icon: CalendarClock,
      },
    ],
  },
  {
    id: "presence",
    label: "Présence",
    icon: FaHandPointer,
    href: "/dashboard/attendance",
    subItems: [
      {
        id: "classroom",
        label: "Classroom",
        href: "/dashboard/attendance/classroom",
        icon: FaGraduationCap,
      },
      {
        id: "staff",
        label: "Éducateurs",
        href: "/dashboard/attendance/staff",
        icon: User,
      },
    ],
  },
  {
    id: "events",
    label: "Événements",
    icon: BsFillCalendarEventFill,
    href: "/dashboard/events",
  },
  {
    id : 'settings',
    label : 'Paramètres',
    icon : Settings,
    href : '/dashboard/settings'
  }
];

export const children = [
  {
    id: 1,
    nom: "Emma Dubois",
    age: "2 ans",
    statut: "present",
    arrivee: "08:30",
    activite: "Jeu libre",
    parent: "Maman: 06.12.34.56.78",
    allergies: [],
  },
  {
    id: 2,
    nom: "Lucas Martin",
    age: "18 mois",
    statut: "present",
    arrivee: "08:45",
    activite: "Sieste",
    parent: "Papa: 06.23.45.67.89",
    allergies: ["arachides"],
  },
  {
    id: 3,
    nom: "Chloé Bernard",
    age: "3 ans",
    statut: "present",
    arrivee: "09:00",
    activite: "Atelier peinture",
    parent: "Maman: 06.34.56.78.90",
    allergies: [],
  },
  {
    id: 4,
    nom: "Noah Petit",
    age: "2.5 ans",
    statut: "absent",
    arrivee: "-",
    activite: "Absent (maladie)",
    parent: "Papa: 06.45.67.89.01",
    allergies: ["lactose"],
  },
];

export const globalActivities = [
  {
    id: 1,
    heure: "09:00",
    activite: "Accueil et jeu libre",
    groupe: "Tous",
    responsable: "Marie",
    statut: "termine",
  },
  {
    id: 2,
    heure: "09:30",
    activite: "Atelier peinture",
    groupe: "Grands (2-3 ans)",
    responsable: "Sophie",
    statut: "en_cours",
  },
  {
    id: 3,
    heure: "10:00",
    activite: "Motricité",
    groupe: "Petits (0-2 ans)",
    responsable: "Julie",
    statut: "planifie",
  },
  {
    id: 4,
    heure: "11:30",
    activite: "Préparation repas",
    groupe: "Tous",
    responsable: "Équipe",
    statut: "planifie",
  },
];

export const globalAlerts = [
  {
    id: 1,
    type: "medical",
    enfant: "Lucas Martin",
    message: "Allergie aux arachides - Attention au goûter",
    heure: "08:45",
    priorite: "haute",
    traite: false,
  },
  {
    id: 2,
    type: "parent",
    enfant: "Emma Dubois",
    message: "Récupération exceptionnelle par grand-mère à 16h",
    heure: "08:30",
    priorite: "moyenne",
    traite: false,
  },
  {
    id: 3,
    type: "personnel",
    message: "Marie en retard de 15min - trafic",
    heure: "08:15",
    priorite: "faible",
    traite: false,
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

export const menuData = [
  {
    id: 1,
    type: "Breakfast",
  },
  {
    id: 2,
    type: "Lunch",
  },
  {
    id: 3,
    type: "Gouter",
  },
];

export const imagesArray = {
  BREAKFAST:
    "https://www.academiedugout.fr/images/7623/948-580/19_oignons_biscotte_emmental_0986.eps.jpg?poix=50&poiy=50",
  LUNCH:
    "https://cache.marieclaire.fr/data/photo/w1000_c17/cuisine/i13_ratrap_img1/35316117.jpg",
  GOUTER:
    "https://assets.afcdn.com/recipe/20161207/16495_w1024h768c1cx2808cy1872.jpg",
};

export const users = [
  {
    id: 2,
    name: "Pierre",
    familyName: "Martin",
    email: "pierre.martin@creche.com",
    role: "ADMIN",
    isActive: true,
    profile_picture:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Sophie",
    familyName: "Moreau",
    email: "sophie.moreau@creche.com",
    role: "SUPER_ADMIN",
    isActive: true,
    profile_picture:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Jean",
    familyName: "Dupont",
    email: "jean.dupont@parent.com",
    role: "ADMIN",
    isActive: false,
    profile_picture:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 5,
    name: "Anne",
    familyName: "Bernard",
    email: "anne.bernard@creche.com",
    role: "ADMIN",
    isActive: false,
    profile_picture:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 6,
    name: "Lucas",
    familyName: "Petit",
    email: "lucas.petit@parent.com",
    role: "SUPER_ADMIN",
    isActive: true,
    profile_picture:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  },
];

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

export const classNamePerCategory = {
  BEBE: {
    classes: ["Les Câlins", "Les Doudous", "Les Bout’choux"],
  },
  PETIT: {
    classes: ["Les Poussins", "Les Trottineurs", "Les Petits Soleils"],
  },
  MOYEN: {
    classes: ["Les Explorateurs", "Les Petits Artistes", "Les Curieux"],
  },
  GRAND: {
    classes: ["Les Aventuriers", "Les Étoiles", "Les Grands Sages"],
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

export const mockSchedule = [
  // Dimanche
  {
    day: "SUNDAY",
    slot: 1,
    subject: "Accueil Familial",
    location: "Hall Famille",
    icon: Heart,
    category: "ART",
  },
  {
    day: "SUNDAY",
    slot: 2,
    subject: "Ateliers Parents",
    location: "Salle Réunion",
    icon: Users,
    category: "ART",
  },
  {
    day: "SUNDAY",
    slot: 4,
    subject: "Jeux Collectifs",
    location: "Cour de Récré",
    icon: Gamepad2,
    category: "GAME",
  },
  {
    day: "SUNDAY",
    slot: 5,
    subject: "Préparation Semaine",
    location: "Salle Planning",
    icon: CalendarCheck,
    category: "READING",
  },
  // Lundi
  {
    day: "MONDAY",
    slot: 1,
    subject: "Éveil Musical",
    location: "Salle Audio",
    icon: Music,
    category: "ART",
  },
  {
    day: "MONDAY",
    slot: 2,
    subject: "Activités Créatives",
    location: "Atelier Art",
    icon: Palette,
    category: "ART",
  },
  {
    day: "MONDAY",
    slot: 4,
    subject: "Jeux Éducatifs",
    location: "Salle Jeux",
    icon: Gamepad2,
    category: "GAME",
  },
  {
    day: "MONDAY",
    slot: 5,
    subject: "Conte & Lecture",
    location: "Bibliothèque",
    icon: BookOpen,
    category: "READING",
  },

  // Mardi
  {
    day: "TUESDAY",
    slot: 1,
    subject: "Gymnastique",
    location: "Gymnase",
    icon: Heart,
    category: "SPORT",
  },
  {
    day: "TUESDAY",
    slot: 2,
    subject: "Découverte Nature",
    location: "Jardin",
    icon: TreePine,
    category: "SCIENCE",
  },
  {
    day: "TUESDAY",
    slot: 4,
    subject: "Peinture Libre",
    location: "Atelier",
    icon: Palette,
    category: "ART",
  },
  {
    day: "TUESDAY",
    slot: 5,
    subject: "Relaxation",
    location: "Espace Zen",
    icon: Baby,
    category: "SPORT",
  },

  // WEDNESDAY
  {
    day: "WEDNESDAY",
    slot: 1,
    subject: "Accueil Matinal",
    location: "Hall Principal",
    icon: Coffee,
    category: "MUSIC",
  },
  {
    day: "WEDNESDAY",
    slot: 2,
    subject: "Activités Sensorielles",
    location: "Salle Sensorielle",
    icon: Heart,
    category: "SCIENCE",
  },
  {
    day: "WEDNESDAY",
    slot: 4,
    subject: "Chansons & Comptines",
    location: "Salle Musique",
    icon: Music,
    category: "ART",
  },

  // Jeudi
  {
    day: "THURSDAY",
    slot: 1,
    subject: "Motricité Fine",
    location: "Salle Motricité",
    icon: Users,
    category: "SPORT",
  },
  {
    day: "THURSDAY",
    slot: 2,
    subject: "Découverte Couleurs",
    location: "Atelier Couleur",
    icon: Palette,
    category: "SCIENCE",
  },
  {
    day: "THURSDAY",
    slot: 4,
    subject: "Jeux de Construction",
    location: "Espace Jeux",
    icon: Gamepad2,
    category: "GAME",
  },
  {
    day: "THURSDAY",
    slot: 5,
    subject: "Histoire du Soir",
    location: "Coin Lecture",
    icon: BookOpen,
    category: "READING",
  },
];

export const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

export const dayMapping = {
  SUNDAY: "Dimanche",
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
};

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

export const dayLabels = {
  SUNDAY: "Dimanche",
  MONDAY: "Lundi",
  TUESDAY: "Mardi",
  WEDNESDAY: "Mercredi",
  THURSDAY: "Jeudi",
};

export const colors = {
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

export const categoryDescriptions = {
  BEBE: "Pour les tout-petits de 6 mois à 2 ans. Menus adaptés aux besoins nutritionnels des bébés.",
  PETIT:
    "Pour les enfants de 2 à 4 ans. Repas équilibrés et savoureux pour les petits explorateurs.",
  MOYEN:
    "Pour les enfants de 4 à 6 ans. Menus variés pour développer le goût et l'autonomie.",
  GRAND:
    "Pour les enfants de 6 ans et plus. Repas complets pour soutenir leur croissance active.",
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

export const mealColors = {
  Breakfast: {
    light: "bg-gradient-to-tl from-orange-300 via-amber-300 to-yellow-300",
    dark: "bg-gradient-to-tl from-orange-500 via-amber-500 to-yellow-500",
  },
  Lunch: {
    light: "bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400",
    dark: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500",
  },
  Gouter: {
    light: "bg-gradient-to-br from-violet-400 via-purple-400 to-pink-400",
    dark: "bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500",
  },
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

export const createSchedulePeriodModalVariants = {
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

export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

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

export const teachersSectionColors = {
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
      BEBE: "bg-indigo-100 text-indigo-800 border-indigo-300",
      PETIT: "bg-amber-100 text-amber-800 border-amber-300",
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
      BEBE: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
      PETIT: "bg-amber-900/40 text-amber-300 border-amber-700",
      MOYEN: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
      GRAND: "bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700",
    },
    hover: "hover:shadow-2xl hover:shadow-emerald-500/20",
    input:
      "bg-gray-700/50 border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 text-gray-100",
  },
};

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

export const currentMealsSectionColors = {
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

// const renderActivePage = () => {
//   switch (activeTab) {
//     case "dashboard":
//       return <Dashboard context={appContext} />;
//     case "enfants":
//       return <Enfants context={appContext} />;
//     case "presence":
//       return <Presence context={appContext} />;
//     case "activites":
//       return <Activites context={appContext} />;
//     case "repas":
//       return <Repas context={appContext} />;
//     case "planning":
//       return <Planning context={appContext} />;
//     case "personnel":
//       return <Personnel context={appContext} />;
//     case "parents":
//       return <Communication context={appContext} />;
//     case "facturation":
//       return <Facturation context={appContext} />;
//     case "rapports":
//       return <Rapports context={appContext} />;
//     case "parametres":
//       return <Parametres context={appContext} />;
//     default:
//       return <Dashboard context={appContext} />;
//   }
// };
