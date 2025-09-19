"use client";
import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProgrammedMealsManagmentPage from "./components/ProgrammedMealsSection";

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
  return <ProgrammedMealsManagmentPage />;
}
