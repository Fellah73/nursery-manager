import {
  Apple,
  Baby,
  Banana,
  Brush,
  Calendar,
  Candy,
  CandyCane,
  ChefHat,
  Clock,
  FacebookIcon,
  InstagramIcon,
  Leaf,
  LinkedinIcon,
  Lollipop,
  Mail,
  MapPin,
  MicVocal,
  Milk,
  Palette,
  Phone,
  Rabbit,
  School,
  Shapes,
  Shell,
  Shield,
  ToyBrick,
  TwitterIcon,
  Utensils,
  Volleyball,
  X,
  YoutubeIcon
} from "lucide-react";
import { PiLego } from "react-icons/pi";
import { SiTiktok } from "react-icons/si";

// objects
export const navItems = [
  { label: "About", href: "#hero" },
  { label: "Why Us", href: "#features" },
  { label: "Events", href: "#events" },
  { label: "Meals", href: "#food" },
  { label: "Testimonials", href: "#testimonials" },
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

export const sectionStats = [
  { value: "3", label: "Meals / day" },
  { value: "100%", label: "Homemade" },
  { value: "5", label: "Days / week" },
  { value: "0", label: "Preservative" },
];

export const mockMeals = [
  {
    id: 1,
    mealType: "Breakfast",
    dayOfWeek: "MONDAY",
    drink: "Fresh orange juice",
    snack: "Homemade cookies",
    image:
      "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/f53a9e2c-274b-4a4b-a410-126e60873b75.png",
    badge: "Favorite",
    highlight: "Rich in vitamins",
    description:
      "A balanced breakfast to start the day right, with fresh and nutritious foods adapted for children.",
    stats: [
      { label: "Calories", value: "280 kcal" },
      { label: "Protein", value: "8g" },
      { label: "Fiber", value: "3g" },
    ],
  },
  {
    id: 2,
    mealType: "Lunch",
    dayOfWeek: "MONDAY",
    starter: "Green salad",
    main_course: "Roasted chicken",
    side_dish: "Green beans",
    dessert: "Pear compote",
    drink: "Still water",
    image:
      "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/526099e3-5c1d-4420-b942-f8daba832569.png",
    badge: "Balanced",
    highlight: "Complete meal",
    description:
      "A complete and flavorful lunch, carefully prepared by our chef to ensure healthy and balanced nutrition.",
    stats: [
      { label: "Calories", value: "520 kcal" },
      { label: "Protein", value: "32g" },
      { label: "Vegetables", value: "3 portions" },
    ],
  },
  {
    id: 3,
    mealType: "Gouter",
    dayOfWeek: "MONDAY",
    drink: "Whole milk",
    snack: "Seasonal fruits",
    image:
      "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/7b5749fb-ba3b-4380-9d10-c19b89b18f38.png",
    badge: "Healthy choice",
    highlight: "100% natural",
    description:
      "A healthy and delicious snack to recharge our little explorers' batteries in the late afternoon.",
    stats: [
      { label: "Calories", value: "180 kcal" },
      { label: "Calcium", value: "280mg" },
      { label: "Sugars", value: "12g" },
    ],
  },
];

export const mealTypeConfig = {
  Breakfast: {
    label: "Petit-déjeuner",
    time: "08:00 — 08:30",
    colorLight: "from-amber-400 via-orange-400 to-yellow-400",
    bgLight: "from-amber-50 to-orange-50",
    borderLight: "border-amber-200",
    accentLight: "bg-amber-500",
    textAccent: "text-amber-600",
    pillBg: "bg-amber-100",
    pillText: "text-amber-700",
  },
  Lunch: {
    label: "Déjeuner",
    time: "12:00 — 13:30",
    colorLight: "from-cyan-400 via-teal-400 to-emerald-400",
    bgLight: "from-cyan-50 to-teal-50",
    borderLight: "border-cyan-200",
    accentLight: "bg-cyan-500",
    textAccent: "text-cyan-600",
    pillBg: "bg-cyan-100",
    pillText: "text-cyan-700",
  },
  Gouter: {
    label: "Goûter",
    time: "17:30 — 17:45",
    colorLight: "from-violet-400 via-purple-400 to-pink-400",
    bgLight: "from-violet-50 to-pink-50",
    borderLight: "border-violet-200",
    accentLight: "bg-violet-500",
    textAccent: "text-violet-600",
    pillBg: "bg-violet-100",
    pillText: "text-violet-700",
  },
};

export const mealsFeatures = [
  {
    icon: ChefHat,
    title: "Head chef",
    desc: "Our dishes are prepared each morning with fresh ingredients, selected according to the season",
    text: "text-amber-500",
  },
  {
    icon: Leaf,
    title: "Local products",
    desc: "We promote local producers to ensure freshness and quality in every meal",
    text: "text-cyan-500",
  },
];

export const mockTestimonials = [
  {
    name: "Sarah Benali",
    designation: "Mother of Yasmine, 2 years old",
    quote:
      "Yasmine comes home with a big smile every day. The staff genuinely care about each child's development.",
    src: "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/86df8b9b-c289-4ee6-a405-29d0313eaa46.jpg",
    rating: 5,
    date: "January 15, 2026",
  },
  {
    name: "Karim Meziane",
    designation: "Father of Adam, 2 years old",
    quote:
      "We felt completely at ease from day one. The meals are fresh and the educators are warm and attentive.",
    src: "https://images.unsplash.com/photo-1592473879899-522b55c6adb1?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 5,
    date: "February 3, 2026",
  },
  {
    name: "Nadia Oukaci",
    designation: "Mother of Lina, 6 months",
    quote:
      "El Amel welcomed both twins with open arms. The personalized attention helped them flourish individually.",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=500&fit=crop",
    rating: 5,
    date: "December 20, 2025",
  },
];

// contact 
export const contactInfo = [
  { key: "address", icon: MapPin },
  { key: "phone", icon: Phone },
  { key: "email", icon: Mail },
];

export const schedule = [
  { day: "Sunday – Thursday", icon: Clock, hours: "08:00 – 17:00", open: true },
  { day: "Friday – Saturday", icon: X, hours: "Closed", open: false },
];

export const socials = [
  {
    key: "facebook",
    icon: FacebookIcon,
    href: "#",
    label: "Facebook",
    color: "text-blue-500",
  },
  {
    key: "instagram",
    icon: InstagramIcon,
    href: "#",
    label: "Instagram",
    color: "text-pink-500",
  },
  {
    key: "twitter",
    icon: TwitterIcon,
    href: "#",
    label: "Twitter",
    color: "text-blue-400",
  },
  {
    key: "linkedin",
    icon: LinkedinIcon,
    href: "#",
    label: "LinkedIn",
    color: "text-blue-600",
  },
  {
    key: "youtube",
    icon: YoutubeIcon,
    href: "#",
    label: "YouTube",
    color: "text-red-500",
  },
  {
    key: "tiktok",
    icon: SiTiktok,
    href: "#",
    label: "TikTok",
    color: "text-black",
  },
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
