"use client";
import { useUser } from "@/contexts/UserContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import ClassroomAttendancesSection from "./components/ClassroomAttendancesSection";
import AdminClassroomAttendancesSection from "./components/AdminClassroomAttendancesSection";

export default function page() {
  const { user, accessRoles } = useUser();
  const pathname = usePathname();

  // acces handling
  if (user && !accessRoles(pathname.split("/").slice(-2)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  return user.role === "TEACHER" ? (
    <ClassroomAttendancesSection />
  ) : user.role === "ADMIN" || user.role === "SUPER_ADMIN" ? (
    <AdminClassroomAttendancesSection />
  ) : null;
}
