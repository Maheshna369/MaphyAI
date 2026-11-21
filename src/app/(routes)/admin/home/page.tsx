"use client";
import Home from "@/src/components/Admin/Home/Home";
import Navbar from "@/src/components/Admin/Home/Navbar";

const page = () => {
  return (
    <div className="w-screen h-screen flex flex-col  bg-[#E8EAEC] lg:px-10 lg:py-3">
      <Navbar />
      <Home />
    </div>
  );
};

export default page;
