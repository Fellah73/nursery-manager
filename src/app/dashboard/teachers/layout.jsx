import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: `Teachers | Nursery Manager`,
  description:
    "Manage your nursery's teaching staff — view educator profiles and monitor performance across all age groups.",
  keywords: [
    "teachers",
    "educators",
    "staff",
    "teaching staff",
    "nursery educators",
    "staff management",
  ],
};

export default function TeachersLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
