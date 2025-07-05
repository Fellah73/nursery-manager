import { EdgeStoreProvider } from "@/lib/edgestore";

export default function ProfileLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
