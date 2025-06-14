import { hr } from "date-fns/locale";
import {
  Baby,
  BookOpen,
  Calendar,
  Euro,
  FileText,
  Home,
  MessageCircle,
  Settings,
  UserCheck,
  Users,
  Utensils,
} from "lucide-react";

export const sidebarItems = [
  {
    id: "dashboard",
    label: "Tableau de bord",
    icon: Home,
    href: "/dashboard/overview",
  },
  { 
    id: "enfants", 
    label: "Enfants", 
    icon: Baby, 
    href: "/dashboard/children" 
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
