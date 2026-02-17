"use client";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import SettingsSection from "./components/SettingsSection";

export default function page() {
  const { user, accessRoles } = useUser();

  if (user && !accessRoles("teachers")) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <SettingsSection />;
}
