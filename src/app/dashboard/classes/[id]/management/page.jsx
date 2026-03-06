"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import ManagementSection from "@/app/dashboard/classes/[id]/management/components/ManagementSection";
import { useUser } from "@/contexts/UserContext";
import { useEffect } from "react";
export default function page() {
  const { user, accessRoles } = useUser();
  const pathName = usePathname();

  if (user && !accessRoles(pathName.split("/").slice(-3)[0])) {
    const router = useRouter();

    useEffect(() => {
      router.back();
    }, [router]);

    return <div>Access Denied</div>;
  }

  const { id } = useParams();
  return <ManagementSection classId={id} />;
}
