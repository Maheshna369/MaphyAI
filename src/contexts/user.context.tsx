"use client";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { toast, Toaster } from "sonner";
import { da } from "zod/v4/locales";

const SERVICE_TYPES = [
  "business_website",
  "ai_chatbot_integration",
  "custom_web_application",
  "website_redesign",
  "ecommerce_website",
  "not_sure",
] as const; // 'as const' makes the values read-only literals

// This creates a type: "business_website" | "ai_chatbot_integration" | ...
type ServiceType = (typeof SERVICE_TYPES)[number];

// For status, a Union Type is cleaner than a formal Enum
type LeadStatus =
  | "new-inquiry"
  | "contacted"
  | "discovery"
  | "proposal-sent"
  | "negotiation"
  | "awaiting-decision"
  | "won"
  | "lost";
type TIMELINEUNIT = "days" | "weeks" | "months";
export interface UserProps {
  name: string;
  email: string;
  userId: string;
  phoneNumber: {
    country: string;
    countryCode: string;
    number: string;
    fullNumber: string;
  };
  // Use '[]' at the end to define this as an array of objects
  leads: {
    id: string;
    message: string;
    serviceTypes: ServiceType;
    budget: string;
    timeline: {
      timelineValue: string;
      timelineUnit: TIMELINEUNIT;
    };
    source: string;
    status: LeadStatus;
    createdAt: Date;
    updatedAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}
export interface userContextProps {
  user: UserProps | null;
  setUser: React.Dispatch<React.SetStateAction<UserProps | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export const UserContext = createContext<userContextProps | null>(null);
export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<UserProps | null>(null);

  useEffect(() => {
    let active = true;

    const fetchUser = async () => {
      setLoading(true);

      try {
        if (!backendUri) {
          throw new Error("Backend URL is missing");
        }

        const { data } = await axios.get(`${backendUri}/api/get-user`, {
          withCredentials: true,
        });

        if (!active) return;

        if (data.success && data.user) {
          setUser({
            ...data.user,
            leads: Array.isArray(data.leads) ? data.leads : [],
          });
        } else {
          setUser(null);
        }
      } catch (error) {
        if (active) {
          setUser(null);
          console.error("Failed to restore user session:", error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => {
      active = false;
    };
  }, [backendUri]);

  return (
    <UserContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </UserContext.Provider>
  );
};
