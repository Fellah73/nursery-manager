"use client";

import { useParams } from "next/navigation";
import ManagementSection from "./components/ClassManamgentSection";
export default function page() {
  const { id } = useParams();
  return <ManagementSection classId={id} />;
}
