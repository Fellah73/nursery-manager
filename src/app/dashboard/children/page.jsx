"use client";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ChildrenManagementPage from "./components/childrenSection";
export default function page() {
  const { user, accessRoles } = useUser();

  // acces handling
  if (user && !accessRoles("children")) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <ChildrenManagementPage />;
}
