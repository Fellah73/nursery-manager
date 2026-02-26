import {
  Baby,
  CalendarCheck,
  CalendarClock,
  CircleUserRound,
  GraduationCap,
  Home,
  School,
  Settings,
  Timer,
  User,
  Users,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";
import { BsCalendar3WeekFill, BsFillCalendarEventFill } from "react-icons/bs";
import { FaGraduationCap } from "react-icons/fa";
import { FaHandPointer } from "react-icons/fa6";



// objects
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
    id: "children",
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
    id: "meals",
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
    id: "attendance",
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
    id: "settings",
    label: "Paramètres",
    icon: Settings,
    href: "/dashboard/settings",
  },
];
