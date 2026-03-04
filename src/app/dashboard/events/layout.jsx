import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: `Events Management | Nursery Manager`,
  description:
    "Manage all nursery events — create, update and delete events, handle event media, explore the events calendar, and keep track of upcoming children's birthdays.",
  keywords: [
    "events",
    "create event",
    "update event",
    "delete event",
    "event media",
    "events calendar",
    "birthdays",
    "upcoming birthdays",
    "nursery events",
    "event management",
  ],
};

export default function EventsLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
