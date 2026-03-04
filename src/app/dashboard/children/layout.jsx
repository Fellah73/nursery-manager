import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: `Children | Nursery Manager`,
  description:
    "Access and manage all enrolled children's profiles — personal details, age group, allergies, assigned educator.",
  keywords: [
    "children",
    "enrolled kids",
    "child profile",
    "age group",
    "allergies",
    "attendance",
    "nursery children",
  ],
};

export default function ChildrenLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
