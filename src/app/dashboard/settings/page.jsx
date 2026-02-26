"use client";
import { useUser } from "@/contexts/UserContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import SettingsSection from "./components/SettingsSection";

export default function page() {
  const { user, accessRoles } = useUser();
  const pathname = usePathname();

  if (user && !accessRoles(pathname.split("/").slice(-1)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <SettingsSection />;
}
