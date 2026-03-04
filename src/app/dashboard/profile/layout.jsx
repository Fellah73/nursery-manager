import { EdgeStoreProvider } from "@/lib/edgestore";

export const metadata = {
  title: `My Profile | Nursery Manager`,
  description:
    "View and update your personal information, change your password, and manage your account.",
  keywords: [
    "profile",
    "account settings",
    "personal information",
    "change password",
    "user preferences",
    "account management",
  ],
};

export default function ProfileLayout({ children }) {
  return <EdgeStoreProvider>{children}</EdgeStoreProvider>;
}
