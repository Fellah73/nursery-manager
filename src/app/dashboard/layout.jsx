import Header from "@/app/dashboard/components/layout/Header";
import Sidebar from "@/app/dashboard/components/layout/Sidebar";
import { SidebarProvider } from "@/contexts/SideBardContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { UserProvider } from "@/contexts/UserContext";

export const metadata = {
  title: "Dashboard Overview | Nursery Manager",
  description:
    "Get a real-time snapshot of your nursery — active children, classes, upcoming events and birthdays indicators all in one place.",
  keywords: [
    "dashboard",
    "overview",
    "nursery management",
    "children stats",
    "event indicators",
    "creche overview",
  ],
};

export default function ProfileLayout({ children }) {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <UserProvider>
          <Header />
          <div className="h-screen bg-gradient-to-br from-blue-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 flex transition-colors duration-300">
            <Sidebar />
            <div className="flex-1 flex flex-col">{children}</div>
          </div>
        </UserProvider>
      </SidebarProvider>
    </ThemeProvider>
  );
}
