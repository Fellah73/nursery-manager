"use client";

import { useUser } from "@/contexts/UserContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import ProgrammingScheduleManagementPage from "./components/ProgrammingScheduleSection";

export default function page() {
  const { user, accessRoles } = useUser();
  const pathName = usePathname();

  if (user && !accessRoles(pathName.split("/").slice(-2)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <ProgrammingScheduleManagementPage />;
}
