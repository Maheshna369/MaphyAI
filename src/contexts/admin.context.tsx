"use client";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { toast, Toaster } from "sonner";

export interface AdminProps {
  name: string;
  username: string;
  email: string;
  adminType: string;
  displayPicture: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface adminContextProps {
  admin: AdminProps | null;
  setAdmin: React.Dispatch<React.SetStateAction<AdminProps | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export const AdminContext = createContext<adminContextProps | null>(null);
export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const [loading, setLoading] = useState<boolean>(true);
  const [admin, setAdmin] = useState<AdminProps | null>(null);
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        let isAdmin;
        setLoading(true);
        const res1 = await axios.get("/api/admin", { withCredentials: true });
        const data1 = res1.data;
        console.log("Admin check response: ", data1);
        if (res1.status === 200) {
          if (data1.success) {
            isAdmin = data1.isAdmin;
          } else {
            isAdmin = data1.isAdmin;
          }
        }

        if (isAdmin) {
          const response = await axios.get(`${backendUri}/api/admin`, {
            withCredentials: true,
          });
          const data = response.data;
          if (response.status === 200) {
            if (data.success) {
              const adminData = data.admin;

              setAdmin({
                name: adminData.name,
                username: adminData.username,
                email: adminData.email,
                adminType: adminData.adminType,
                displayPicture: adminData.displayPicture,
                createdAt: adminData.createdAt || null,
                updatedAt: adminData.updatedAt || null,
              });
            } else {
              toast.info(data.message);
            }
          }
        } else {
          return toast.info(data1.message);
        }
      } catch (error) {
        console.error(`Error fetching admin data: ${error}`);
        toast.error("Failed to fetch admin data. Please try again.");
      }
    };
    fetchAdmin().finally(() => setLoading(false));
  }, []);
  return (
    <AdminContext.Provider value={{ admin, setAdmin, loading, setLoading }}>
      {children}
    </AdminContext.Provider>
  );
};
