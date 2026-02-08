import { EdgeStoreProvider } from "@/lib/edgestore";

export default function EventsLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
