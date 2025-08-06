"use client";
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
      if (pageName === "users" || pageName === "children") return false;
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
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setUser(data.user);
          console.log("User fetched successfully");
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
  }, [isFetching]);

  const revalidateUser = async () => {
    try {
      const res = await fetch(`http://localhost:3001/auth/me`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setUser(data.user);
        console.log("User revalidated successfully");
      } else {
        console.log(
          "Failed to revalidate user:",
          data.message || "Unknown error"
        );
      }
    } catch (error) {
      console.error("Error revalidating user:", error);
    }
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, revalidateUser, loading, accessRoles }}
    >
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
