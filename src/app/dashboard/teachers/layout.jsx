import { EdgeStoreProvider } from "@/lib/edgestore";

export default function TeachersLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
