import { EdgeStoreProvider } from "@/lib/edgestore";

export default function AuthLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
