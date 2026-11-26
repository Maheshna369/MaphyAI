"use client";
import React, { useEffect } from "react";
import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import { useRouter } from "next/navigation";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import MaphyAI from "../components/MaphyAI";

const page = () => {
  return (
    <>
      <MaphyAI />
      <div className="w-screen h-auto flex flex-col justify-center items-center bg-linear-to-t from-[#fff1eb] to-[#ace0f9] px-8 py-3 lg:px-16 lg:py-5">
        <Navbar />
        <Hero />
      </div>
      <Services />
      <Pricing />
      <Testimonials />
      <Suspense fallback={<div>Loading contact form...</div>}>
        <Contact />
      </Suspense>
      <Footer />
    </>
  );
};

export default page;
