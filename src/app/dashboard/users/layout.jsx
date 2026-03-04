import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: "Users Management | Nursery Manager",
  description:
    "Manage all nursery users and administrators. Add, edit, or deactivate accounts and control access permissions across the platform.",
  keywords: [
    "users",
    "admin accounts",
    "user roles",
    "permissions",
    "nursery staff",
    "account management",
  ],
};

export default function UsersLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
