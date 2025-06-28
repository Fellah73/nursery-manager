"use client";
import { tr } from "date-fns/locale";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const isFetching = useRef(false);
  const accessRoles = (pageName) => {
    if (!user) return false;
    if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
      if (pageName === "dashboard" || pageName === "users") return false;
    }
    if (user.role !== "SUPER_ADMIN") {
      if (pageName === "users") return false;
    }
    return true;
  };

  useEffect(() => {
    if (isFetching.current) return;

    const fetchUser = async () => {
      isFetching.current = true;

      try {
        const res = await fetch(`http://localhost:3001/auth/me`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include", // ✅ Envoie les cookies
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setUser(data.user);
          console.log("User fetched successfully:", data);
        } else {
          console.log("Failed to fetch user:", data.message || "Unknown error");
          setUser(null);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loading, accessRoles }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
