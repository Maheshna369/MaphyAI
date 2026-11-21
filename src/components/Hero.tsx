"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Hero = () => {
  const router = useRouter();
  return (
    <section className="w-full lg:w-full flex flex-col justify-evenly items-center pt-17 lg:pt-21 gap-3 lg:gap-5 text-center">
      <h2 className="text-black font-bold text-start lg:text-center text-xl lg:text-3xl">
        I Build AI-Powered Websites That Turn Visitors Into Paying Customers
      </h2>
      <p className="text-black text-start lg:text-center font-normal">
        Get a high-converting website with built-in AI chat, lead capture, and
        automation - designed to grow your business, not just look good.
      </p>
      <div className="w-full flex justify-center items-center gap-2 py-2 lg:py-3 lg:gap-10">
        <Image
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
          className="-rotate-45 w-22.5 h-22.5 lg:w-62.5 lg:h-62.5 object-cover"
          src="/hero/1.avif"
          height={250}
          width={250}
          alt="First image of hero section"
        />

        <Image
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
          className="w-27.5 h-45.75 lg:w-75 lg:h-125 object-cover"
          src="/hero/2.avif"
          height={500}
          width={300}
          alt="Second image of hero section"
        />

        <Image
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
          className="rotate-45 w-22.5 h-22.5 lg:w-62.5 lg:h-62.5 object-cover"
          src="/hero/3.avif"
          height={250}
          width={250}
          alt="Third image of hero section"
        />
      </div>
      <div className="flex justify-between lg:justify-center items-center gap-10 lg:gap-20">
        <Link
          href={"#contact"}
          className="bg-black text-white px-3 py-1 lg:px-10 lg:py-5 flex text-center rounded-4xl lg:rounded-2xl hover:scale-110 transition duration-300"
        >
          Get Your Website
        </Link>
        <Link
          href={"/?formMessage=I%20want%20to%20book%20a%20free%20demo#contact"}
          className="bg-white text-black px-3 py-1 lg:px-10 lg:py-5 flex text-center rounded-4xl lg:rounded-2xl hover:scale-110 transition duration-300"
        >
          Book a Free Demo
        </Link>
      </div>

      <div className="flex flex-row flex-wrap items-center gap-1 lg:gap-3 text-xs">
        {[
          "Fast Delivery (3–5 days)",
          "AI Chatbot Integration",
          "Conversion-Focused Design",
        ].map((item, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full border border-gray-200 bg-white text-gray-700
                 hover:border-yellow-400 hover:text-black hover:shadow-sm
                 transition-all duration-200"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
