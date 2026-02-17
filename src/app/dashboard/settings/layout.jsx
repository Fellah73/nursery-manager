import { Toaster } from "@/components/ui/toaster";
import { EdgeStoreProvider } from "@/lib/edgestore";

export default function SettingsLayout({ children }) {
  return (
    <EdgeStoreProvider>
      {children}
      <Toaster />
    </EdgeStoreProvider>
  );
}
