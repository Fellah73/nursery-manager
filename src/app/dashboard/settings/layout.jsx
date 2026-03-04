import { Toaster } from "@/components/ui/toaster";
import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: `Settings | Nursery Manager`,
  description:
    "Configure your nursery's core settings — manage opening and closing hours, time slots per day, operational days, and customize your nursery's public identity including name, slogan, logo and social media links.",
  keywords: [
    "settings",
    "opening hours",
    "closing hours",
    "time slots",
    "operational days",
    "nursery configuration",
    "nursery profile",
    "nursery name",
    "slogan",
    "logo",
    "social links",
    "brand identity",
    "nursery settings",
  ],
};

export default function SettingsLayout({ children }) {
  return (
    <EdgeStoreProvider>
      {children}
      <Toaster />
    </EdgeStoreProvider>
  );
}
