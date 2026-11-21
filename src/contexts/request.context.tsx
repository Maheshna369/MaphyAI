"use client";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { toast, Toaster } from "sonner";

type REQUEST_TYPE = "lead-deletion" | "lead-modification" | "profile";

// For status, a Union Type is cleaner than a formal Enum
type STATUS = "pending" | "in-progress" | "resolved" | "rejected" | "cancelled";
type PRIORITY = "low" | "high" | "urgent";
interface requests {
  requestId: string;
  leadId: string | null;
  requestType: REQUEST_TYPE;
  message: string | null;
  status: STATUS;
  priority: PRIORITY;
  adminResponse: string | null;
  resolvedBy: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
export interface finalRequest {
  userId: string;
  requests: requests[];
  createdAt: Date;
  updatedAt: Date;
}
[];

export interface userContextProps {
  requests: finalRequest | null;
  setRequests: React.Dispatch<React.SetStateAction<finalRequest | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export const UserRequestsContext = createContext<userContextProps | null>(null);
export const UserRequestsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const [loading, setLoading] = useState<boolean>(true);
  const [requests, setRequests] = useState<finalRequest | null>(null);
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${backendUri}/api/requests`, {
          withCredentials: true,
        });
        const data = response.data;
        if (response.status === 200) {
          if (data.success) {
            const requests = data.userRequests;
            setRequests(requests);
            toast.success(data.message);
          } else {
            toast.info(data.message);
          }
        }
      } catch (error) {
        console.error(`Error fetching user requests: ${error}`);
        toast.error("Failed to fetch user requests. Please try again.");
      }
    };
    fetchRequests().finally(() => setLoading(false));
  }, []);
  return (
    <UserRequestsContext.Provider
      value={{ requests, setRequests, loading, setLoading }}
    >
      {children}
    </UserRequestsContext.Provider>
  );
};
