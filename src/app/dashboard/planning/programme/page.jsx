"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProgrammingScheduleManagementPage from "./components/ProgrammingScheduleSection";

export default function page() {
  const { user, accessRoles } = useUser();

  // acces handling
  if (user && !accessRoles("teachers")) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <ProgrammingScheduleManagementPage />;
}
