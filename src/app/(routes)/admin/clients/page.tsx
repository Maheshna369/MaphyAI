"use client";
import React from "react";
import AllClients from "@/src/components/Admin/Clients/AllClients";
import Navbar from "@/src/components/Admin/Home/Navbar";
import Footer from "@/src/components/Footer";

const page = () => {
  return (
    <>
      <div className="w-screen h-screen flex flex-col  bg-[#E8EAEC] lg:px-10 lg:py-3">
        <Navbar />
        <AllClients />
      </div>
    </>
  );
};

export default page;
