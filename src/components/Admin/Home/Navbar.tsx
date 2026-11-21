"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Bolt } from "lucide-react";
import { Bell } from "lucide-react";
import { AdminContext } from "@/src/contexts/admin.context";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const adminContext = useContext(AdminContext);
  const loading = adminContext?.loading;
  const admin = adminContext?.admin;
  const setAdmin = adminContext?.setAdmin;
  const apRef = useRef<HTMLDivElement>(null);
  const [showAP, setShowAP] = useState<boolean>(false);
  const [logoutLoading, setLogoutLoading] = useState<boolean>(false);
  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URI}/api/admin/logout`,
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success && setAdmin) {
          setAdmin(null);
          setShowAP(false);
          router.replace("/");
          router.refresh();
          toast.success(data.message);
        } else {
          toast.info(data.message);
        }
      }
    } catch (error) {
      console.error("Error during logout: ", error);
      toast.error("An error occurred during logout. Please try again.");
    } finally {
      setLogoutLoading(false);
    }
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !logoutLoading &&
        apRef.current &&
        !apRef.current.contains(event.target as Node)
      ) {
        setShowAP(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });
  return (
    <header className="w-full h-20 flex justify-between items-center">
      <div>
        <Link href={"/"}>
          <h1 className="font-extrabold text-2xl flex justify-center items-center">
            Maphy
            <Image
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              src="/logo.svg"
              width={20}
              height={20}
              alt="Logo of Website"
            />
          </h1>
        </Link>
      </div>
      <ul className="flex justify-center items-center gap-16">
        {[
          { label: "Home", href: "/admin/home" },
          { label: "Clients", href: "/admin/clients" },
          { label: "Requests", href: "/admin/requests" },
          { label: "Projects", href: "/admin/projects" },
        ].map(({ label, href }) => (
          <li className="hover:underline " key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
      <div className="w-1/2 flex justify-between items-center">
        <div className="w-[60%] bg-white rounded-full flex justify-between items-center px-3 py-1 group hover:scale-110 transition duration-200">
          <input
            className="w-[90%] rounded-full px-3 py-2 focus:outline-none focus:ring-0 focus:border-transparent"
            type="text"
            placeholder="Enter your search request..."
          />
          <span>
            <Search />
          </span>
        </div>
        <ul className="w-1/4 flex justify-between items-center">
          <li className="bg-white p-2 rounded-full group hover:scale-110 transition duration-200">
            <Bolt />
          </li>
          <li className="bg-white p-2 rounded-full group hover:scale-110 transition duration-200">
            <Bell />
          </li>
          <li className="bg-white relative flex justify-center items-center rounded-full group hover:scale-110 transition duration-200">
            <button title={admin?.name} onClick={() => setShowAP(true)}>
              <Image
                className="rounded-full"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                src={admin?.displayPicture || "/default-profile.jpg"}
                width={35}
                height={35}
                alt="Logo of Website"
              />
            </button>
            {showAP && (
              <div
                ref={apRef}
                className="w-80 h-40 absolute top-10 right-0 bg-white text-black flex flex-col justify-center items-center gap-5 rounded-2xl"
              >
                <div className="w-full flex justify-evenly items-center">
                  <Image
                    className="rounded-full"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    src={admin?.displayPicture || "/default-profile.jpg"}
                    width={50}
                    height={50}
                    alt="Logo of Website"
                  />

                  <div className="flex flex-col justify-center items-start ">
                    <div className="flex justify-center items-center gap-1">
                      <h3
                        title={`Name of ${
                          admin?.adminType === "root"
                            ? "Root"
                            : admin?.adminType === "iam"
                              ? "IAM"
                              : null
                        } Administrator is ${admin?.name || "Unknown"}`}
                        className="text-xl font-bold hover:underline"
                      >
                        {loading ? "Loading..." : admin?.name || "Unknown"}
                      </h3>{" "}
                      <span
                        title={
                          admin?.adminType === "root"
                            ? "Root Administrator"
                            : admin?.adminType === "iam"
                              ? "IAM Administrator"
                              : undefined
                        }
                        className=" text-xs font-normal text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-sky-400"
                      >
                        {admin?.adminType === "root"
                          ? "Root"
                          : admin?.adminType === "iam"
                            ? "IAM"
                            : null}
                      </span>{" "}
                    </div>
                    <span className="text-sm font-light">{admin?.email}</span>
                  </div>
                </div>
                <div className="w-full flex justify-evenly items-center">
                  <button
                    title="Go to settings"
                    disabled={loading || logoutLoading}
                    className="bg-blue-500 text-white px-5 py-3 flex justify-center items-center rounded-2xl  group hover:scale-110 transition duration-300"
                  >
                    Go to Settings
                  </button>
                  <button
                    title="Logout your admin account"
                    disabled={loading || logoutLoading}
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-5 py-3 flex justify-center items-center rounded-2xl group hover:scale-110 transition duration-300"
                  >
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
