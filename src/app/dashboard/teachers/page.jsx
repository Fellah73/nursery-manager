"use client";
import { useUser } from "@/contexts/UserContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import TeachersManagementPage from "./components/teachersSection";

export default function page() {
  const { user, accessRoles } = useUser();
  const pathName = usePathname();

  if (user && !accessRoles(pathName.split("/").slice(-1)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }
  return <TeachersManagementPage />;
}
