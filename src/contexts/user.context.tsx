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
    const fetchUser = async () => {
      try {
        let isUser;
        setLoading(true);
        const res1 = await axios.get("/api/user", { withCredentials: true });
        const data1 = res1.data;
        console.log("User check response: ", data1);
        if (res1.status === 200) {
          if (data1.success) {
            isUser = data1.isUser;
          } else {
            isUser = data1.isUser;
          }
        }
        if (isUser) {
          const response = await axios.get(`${backendUri}/api/get-user`, {
            withCredentials: true,
          });
          const data = response.data;
          if (response.status === 200) {
            if (data.success) {
              const userData = data.user;
              const leads = data.leads;
              const formattedLeads = leads.map((lead: any) => ({
                id: lead.id,
                message: lead.message,
                serviceTypes: lead.serviceTypes,
                budget: lead.budget,
                timeline: lead.timeline,
                source: lead.source,
                status: lead.status,
                createdAt: lead.createdAt || null,
                updatedAt: lead.updatedAt || null,
              }));
              setUser({
                name: userData.name,
                email: userData.email,
                userId: userData.userId,
                phoneNumber: {
                  country: userData.phoneNumber.country,
                  countryCode: userData.phoneNumber.countryCode,
                  number: userData.phoneNumber.number,
                  fullNumber: userData.phoneNumber.fullNumber,
                },
                leads: formattedLeads,
                createdAt: userData.createdAt || null,
                updatedAt: userData.updatedAt || null,
              });
              console.log("User data fetched successfully");
            } else {
              toast.info(data.message);
            }
          }
        } else {
          return toast.info(data1.message);
        }
      } catch (error) {
        console.error(`Error fetching user data: ${error}`);
        toast.error("Failed to fetch user data. Please try again.");
      }
    };
    fetchUser().finally(() => setLoading(false));
  }, []);
  return (
    <UserContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </UserContext.Provider>
  );
};
