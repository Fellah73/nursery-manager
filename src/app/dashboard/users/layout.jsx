import { EdgeStoreProvider } from "@/lib/edgestore";

export default function UsersLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
