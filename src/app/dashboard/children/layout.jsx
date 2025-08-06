import { EdgeStoreProvider } from "@/lib/edgestore";

export default function ChildrenLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
