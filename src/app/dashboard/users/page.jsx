"use client";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import UserManagementPage from "./components/usersSection";

export default function page() {
  const { user, accessRoles } = useUser();

  // acces handling
  if (user && !accessRoles("users")) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <UserManagementPage />;
}
