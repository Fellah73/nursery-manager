import { Bus, Cake, Calendar1, Drama, PartyPopper } from "lucide-react";

export const eventsStats = [
  {
    type: "total",
    label: "Total Evenements",
    icon: Calendar1,
    iconColor: {
      dark: "teal-400",
      light: "teal-700",
    },
  },
  {
    type: "excursion",
    label: "Total Excursion",
    icon: Bus,
    iconColor: {
      dark: "orange-300",
      light: "orange-700",
    },
  },
  {
    type: "special_days",
    label: "Journées Spéciales",
    icon: PartyPopper,
    iconColor: {
      dark: "purple-300",
      light: "purple-700",
    },
  },
  {
    type: "spectacles",
    label: "Total Spectacles",
    icon: Drama,
    iconColor: {
      dark: "amber-400",
      light: "stone-600",
    },
  },
  {
    type: "anniversaires",
    label: "Totals Anniversaires",
    icon: Cake,
    iconColor: {
      dark: "pink-400",
      light: "pink-600",
    },
  },
];
