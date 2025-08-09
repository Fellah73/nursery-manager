import {
  Apple,
  Baby,
  Bean,
  BookOpen,
  Bug,
  Calendar,
  Cat,
  CircleUserRound,
  Dog,
  Droplets,
  Egg,
  Euro,
  Feather,
  FileText,
  Fish,
  Home,
  Leaf,
  MessageCircle,
  Milk,
  Nut,
  PaintRoller,
  Pill,
  Settings,
  Shrimp,
  SoapDispenserDroplet,
  Stethoscope,
  Tornado,
  UserCheck,
  Users,
  Utensils,
  UtensilsCrossed,
  Wheat,
  Zap,
} from "lucide-react";

import { GiPollenDust } from "react-icons/gi";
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
    id: "presence",
    label: "Présences",
    icon: UserCheck,
    href: "/dashboard/attendance",
  },
  {
    id: "activites",
    label: "Activités",
    icon: BookOpen,
    href: "/dashboard/activities",
  },
  {
    id: "repas",
    label: "Repas & Santé",
    icon: Utensils,
    href: "/dashboard/meals-health",
  },
  {
    id: "planning",
    label: "Planning",
    icon: Calendar,
    href: "/dashboard/planning",
  },
  {
    id: "personnel",
    label: "Personnel",
    icon: Users,
    href: "/dashboard/staff",
  },
  {
    id: "parents",
    label: "Communication",
    icon: MessageCircle,
    href: "/dashboard/communication",
  },
  {
    id: "facturation",
    label: "Facturation",
    icon: Euro,
    href: "/dashboard/billing",
  },
  {
    id: "rapports",
    label: "Rapports",
    icon: FileText,
    href: "/dashboard/reports",
  },
  {
    id: "parametres",
    label: "Paramètres",
    icon: Settings,
    href: "/dashboard/settings",
  },
  {
    id: "Zid kass",
    label: "Zid kass",
    icon: Milk,
    href: "/dashboard/milk-bank",
  },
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
    id: "menu",
    label: "Menu",
    href: "#menu",
    icon: UtensilsCrossed,
    color: "orange",
    description: "Menus de la semaine",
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
