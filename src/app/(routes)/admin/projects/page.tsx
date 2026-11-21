import Navbar from "@/src/components/Admin/Home/Navbar";
import AllProjects from "@/src/components/Admin/Projects/AllProjects";
import React from "react";

const page = () => {
  return (
    <div className="w-screen h-screen flex flex-col  bg-[#E8EAEC] lg:px-10 lg:py-3">
      <Navbar />
      <AllProjects />
    </div>
  );
};

export default page;
