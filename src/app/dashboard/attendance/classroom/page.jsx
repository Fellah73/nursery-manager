"use client";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ClassroomAttendancesSection from "./components/ClassroomAttendancesSection";
import AdminClassroomAttendancesSection from "./components/AdminClassroomAttendancesSection";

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

  if (!user) {
     console.log("User data is not available yet.");
    return <div>Loading...</div>;
  }

  return user.role === "TEACHER" ? (
    <ClassroomAttendancesSection />
  ) : user.role === "ADMIN" || user.role === "SUPER_ADMIN" ? (
    <AdminClassroomAttendancesSection />
  ) : null;
}
