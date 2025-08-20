"use client";

import { useParams } from "next/navigation";
import ClassAssignmentsPageTwo from "./Components/AssignmentsSection2";
export default function page() {
  const { id } = useParams();
  return <ClassAssignmentsPageTwo classId={id} />;
}
