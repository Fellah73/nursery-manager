"use client";
import { useUser } from "@/contexts/UserContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import ClassRoomManagementPage from "./components/classroomsSection";

export default function page() {
  const { user, accessRoles } = useUser();
  const pathName = usePathname();

  // acces handling
  if (user && !accessRoles(pathName.split("/").slice(-1)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <ClassRoomManagementPage />;
}
