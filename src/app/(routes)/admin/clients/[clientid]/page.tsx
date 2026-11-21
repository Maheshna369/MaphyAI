"use client";
import FetchClient from "@/src/components/Admin/Clients/FetchClient";
import Navbar from "@/src/components/Admin/Home/Navbar";
import { useParams } from "next/navigation";
import React from "react";

const page = () => {
  const params = useParams<{ clientid: string }>();
  return (
    <div className="w-screen h-screen flex flex-col  bg-[#E8EAEC] lg:px-10 lg:py-3">
      <Navbar />
      <FetchClient userId={params.clientid} />
    </div>
  );
};

export default page;
