import Navbar from "@/src/components/Admin/Home/Navbar";
import AllRequests from "@/src/components/Admin/Requests/AllRequests";
import React from "react";

const page = () => {
  return (
    <div className="w-screen h-screen flex flex-col  bg-[#E8EAEC] lg:px-10 lg:py-3">
      <Navbar />
      <AllRequests />
    </div>
  );
};

export default page;
