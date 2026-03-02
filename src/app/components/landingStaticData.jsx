import {
  Apple,
  Baby,
  Banana,
  Brush,
  Calendar,
  Candy,
  CandyCane,
  Lollipop,
  MicVocal,
  Milk,
  Palette,
  Rabbit,
  School,
  Shapes,
  Shell,
  Shield,
  ToyBrick,
  Utensils,
  Volleyball,
} from "lucide-react";
import { PiLego } from "react-icons/pi";

// objects
export const navItems = [
  { label: "À propos", href: "#hero" },
  { label: "Why Us", href: "#features" },
  { label: "Événements", href: "#events" },
  { label: "Repas", href: "#food" },
  { label: "Témoignages", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const floatingIcons = [
  {
    Icon: Shapes,
    color: "text-purple-500",
    position: "top-[15%] left-[12%]",
    delay: 0,
  },
  {
    Icon: ToyBrick,
    color: "text-rose-400",
    position: "top-[30%] left-[85%]",
    delay: 5,
  },
  {
    Icon: Rabbit,
    color: "text-emerald-400",
    position: "top-[8%] left-[75%]",
    delay: 2,
  },
  {
    Icon: Baby,
    color: "text-amber-400",
    position: "top-[45%] left-[15%]",
    delay: 8,
  },
  {
    Icon: Milk,
    color: "text-cyan-300",
    position: "top-[20%] left-[50%]",
    delay: 2,
  },
  {
    Icon: Lollipop,
    color: "text-pink-400",
    position: "top-[65%] left-[80%]",
    delay: 4,
  },
  {
    Icon: CandyCane,
    color: "text-red-400",
    position: "top-[25%] right-[15%]",
    delay: 3,
  },
  {
    Icon: Candy,
    color: "text-orange-300",
    position: "top-[55%] left-[5%]",
    delay: 6,
  },
  {
    Icon: Brush,
    color: "text-blue-500",
    position: "top-[40%] left-[70%]",
    delay: 1,
  },
  {
    Icon: Palette,
    color: "text-indigo-400",
    position: "top-[80%] right-[20%]",
    delay: 7,
  },
  {
    Icon: MicVocal,
    color: "text-violet-400",
    position: "top-[70%] left-[25%]",
    delay: 4,
  },
  {
    Icon: Apple,
    color: "text-red-500",
    position: "top-[35%] left-[95%]",
    delay: 5,
  },
  {
    Icon: Banana,
    color: "text-yellow-400",
    position: "top-[85%] right-[8%]",
    delay: 3,
  },
  {
    Icon: School,
    color: "text-blue-400",
    position: "top-[90%] left-[35%]",
    delay: 6,
  },
  {
    Icon: Volleyball,
    color: "text-amber-300",
    position: "top-[60%] left-[60%]",
    delay: 2,
  },
  {
    Icon: Shell,
    color: "text-teal-400",
    position: "bottom-[10%] right-[25%]",
    delay: 7,
  },
];

export const features = [
  {
    icon: PiLego,
    title: "Joyful Learning",
    description:
      "Creative and educational activities adapted to each age to stimulate children's natural curiosity.",
    iconBg: "bg-pink-200",
    cardBg: "bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100",
  },
  {
    icon: Shield,
    title: "Secure Environment",
    description:
      "A completely secure space with constant surveillance and adapted equipment for parents' peace of mind.",
    iconBg: "bg-gradient-to-br from-blue-300 to-cyan-200",
    cardBg: "bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100",
  },
  {
    icon: Utensils,
    title: "Healthy Nutrition",
    description:
      "Balanced and tasty meals prepared daily with fresh, quality ingredients.",
    iconBg: "bg-gradient-to-br from-emerald-300 to-green-200",
    cardBg: "bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100",
  },
  {
    icon: Calendar,
    title: "Special Events",
    description:
      "Birthdays, field trips, shows and parties to create unforgettable memories.",
    iconBg: "bg-gradient-to-br from-amber-300 to-amber-200",
    cardBg: "bg-gradient-to-br from-amber-50 via-amber-50 to-amber-100",
  },
];

export const mockEvents = [
  {
    id: 27,
    title: "Excursion vers une mussée",
    description:
      "Une excursion au Musée national du Bardo permettra aux enfants de découvrir des objets anciens, des animaux naturalisés et des trésors de l’histoire de manière ludique et éducative.",
    eventType: "FIELD_TRIP",
    eventDate: "2026-02-24T00:00:00.000Z",
    location: "Mussée de Bardou",
    images: [
      {
        mediaUrl:
          "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/c36d748b-c38a-43ca-b921-cb040ff6f787.jpg",
      },
      {
        mediaUrl:
          "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/6c67b269-d543-4257-a944-7b7eca49cdf9.jpg",
      },
      {
        mediaUrl:
          "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/dbabd40f-e5b6-4ecb-9035-3b7b7521748b.jpg",
      },
    ],
  },
  {
    id: 28,
    title: "Journée Du Savoir",
    description:
      "La célébration de la Fête du Savoir du 16 avril est une occasion spéciale pour valoriser l’importance de l’éducation, de la lecture et de la culture dans la vie des enfants.",
    eventType: "CELEBRATION",
    eventDate: "2026-02-25T00:00:00.000Z",
    location: "Créche",
    images: [
      {
        mediaUrl:
          "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/925a1881-654f-4474-9df3-3ba8395a9e7f.png",
      },
      {
        mediaUrl:
          "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/ee11e692-eba3-40b4-a32c-32c802f9c58b.png",
      },
    ],
  },
];

export const stats = [
  { type: "FIELD_TRIP", label: "Trips" },
  { type: "CELEBRATION", label: "Celebrations" },
  { type: "PERFORMANCE", label: "Show" },
  { type: "BIRTHDAY", label: "Birthdays" },
];

// variants
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export const statsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};
