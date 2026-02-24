"use client";
import config from "@/config/environment";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [nurserySettings, setNurserySettings] = useState(null);
  const [nurseryProfile, setNurseryProfile] = useState(null);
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

  // user
  useEffect(() => {
    if (isFetching.current) return;

    const fetchUser = async () => {
      isFetching.current = true;

      try {
        const res = await fetch(`${config.apiUrl}/auth/me`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setUser(data.user);
        } else {
          console.error(
            "Failed to fetch user:",
            data.message || "Unknown error"
          );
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

  // nursery settings
  useEffect(() => {
    if (!user) return;

    const fetchSettings = async () => {
      try {
        const res = await fetch(
          `${config.apiUrl}/settings?admin_id=${user.id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );

        if (!res.ok) {
          console.error(
            "Failed to fetch settings: Network response was not ok"
          );
          return;
        }

        const data = await res.json();

        if (data.success) {
          setNurserySettings(data.settings);
        } else {
          console.error(
            "Failed to fetch settings:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      }
    };

    fetchSettings();
  }, [user]);

  // nursery profile
  useEffect(() => {
    if (!user) return;

    const fetchNurseryProfile = async () => {
      try {
        const res = await fetch(`${config.apiUrl}/settings/profile`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        if (!res.ok) {
          console.error(
            "Failed to fetch nursery profile: Network response was not ok"
          );
          return;
        }

        const data = await res.json();

        if (data.success) {
          setNurseryProfile(data.profile);
        } else {
          console.error(
            "Failed to fetch nursery profile:",
            data.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching nursery profile:", error);
      }
    };

    fetchNurseryProfile();
  }, [user]);

  const revalidateUser = async (email) => {
    try {
      const res = await fetch(
        `${config.apiUrl}/auth/revalidate?email=${email}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        }
      );

      const data = await res.json();

      if (res.ok && data.success) {
        setUser(data.user);
      } else {
        console.error(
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
      value={{
        user,
        setUser,
        nurserySettings,
        nurseryProfile,
        revalidateUser,
        loading,
        accessRoles,
      }}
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
