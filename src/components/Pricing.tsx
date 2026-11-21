"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";

const Pricing = () => {
  const [currCurrency, setCurrCurrency] = useState<string | null>("");
  const allPackages = [
    {
      title: "Starter Website",
      desc: "Perfect for individuals or small businesses getting started online.",
      type: "ordinary",
      pricings: {
        inr: "₹4,999",
        usd: "$59",
      },
      points: [
        " 1–3 pages website",
        "Mobile responsive design",
        "Contact form",
        "Basic SEO setup",
        "Delivery in 3–5 days",
      ],
    },
    {
      title: "Business Website + AI",
      desc: "Best for businesses that want leads, automation, and better conversions.",
      type: "popular",
      pricings: {
        inr: "₹9,999",
        usd: "$129",
      },
      points: [
        "Everything in Starter",
        "Up to 5 pages",
        "AI chatbot integration",
        "Lead capture optimization",
        "Performance optimization",
        "Delivery in 5–7 days ",
      ],
    },
    {
      title: "Custom Web App / SaaS",
      desc: "For startups and businesses needing advanced functionality or custom systems.",
      type: "custom",
      pricings: {
        inr: "Custom Pricing",
        usd: "$299+",
      },
      points: [
        "Custom features & dashboards",
        "API integrations",
        "Scalable architecture",
        "Full development support",
        "Timeline based on scope",
      ],
    },
  ];

  useEffect(() => {
    const fetchCurrCurrency = async () => {
      const res = await axios.get("/api/currency", {
        withCredentials: true,
      });
      const data = res.data;
      setCurrCurrency(data.currCurrency);
    };
    fetchCurrCurrency();
  }, []);
  return (
    <section
      id="pricing"
      className="w-screen h-auto lg:h-screen flex flex-col justify-center items-center gap-3 lg:gap-6 bg-linear-to-l from-[#fddb92] to-[#d1fdff] px-8 py-3 lg:px-16 lg:py-5"
    >
      <div className="w-full flex flex-col justify-center items-center gap-2 lg:gap-3">
        <h3 className="text-black text-start lg:text-center font-bold text-xl lg:text-3xl">
          Simple, Transparent Pricing
        </h3>
        <p className="text-black text-start lg:text-center font-normal">
          Choose a plan that fits your business needs. Fast delivery. No hidden
          costs.
        </p>
      </div>
      <div className="w-full flex flex-col  lg:grid lg:grid-cols-3 gap-3 lg:gap-8 text-left">
        {allPackages.map((packagge, index) => {
          return (
            <div
              key={index}
              className={`${packagge.type === "popular" ? "bg-yellow-400 p-1" : null} relative  border-gray-600 rounded-xl shadow-sm hover:shadow-2xl transition hover:lg:scale-110 duration-300 overflow-hidden`}
            >
              {packagge.type === "popular" && (
                <span
                  className="
      absolute
      top-3
      -right-12
     w-35
      text-center
      font-normal
      text-black
      text-sm
      
      py-1
      rotate-45
      shadow
    "
                >
                  Popular
                </span>
              )}
              <div
                key={index}
                className={`${packagge.type === "popular" && "pricingcard"} ${packagge.type === "popular" ? "bg-[#303030]" : packagge.type === "custom" ? "bg-white" : "bg-transparent"} ${packagge.type === "popular" ? "text-white" : "text-black"} relative lg:h-full flex flex-col justify-evenly items-center gap-3 p-6 rounded-xl`}
              >
                <h3 className="font-normal text-base lg:text-xl w-full flex justify-center">
                  {packagge.title}
                </h3>
                <div className="w-full justify-center items-center gap-3 lg:gap-5">
                  {packagge.type !== "custom" && (
                    <span
                      className={`${packagge.type === "popular" && "text-yellow-400"} font-normal text-3xl lg:text-5xl w-full flex justify-center`}
                      id={packagge.pricings.inr}
                    >
                      {currCurrency === "USD"
                        ? packagge.pricings.usd
                        : packagge.pricings.inr}
                      <sup className="text-base lg:text-xl ml-1">*</sup>
                    </span>
                  )}

                  <p
                    className={`font-normal ${packagge.type === "popular" ? "text-gray-400" : "text-gray-600"}`}
                  >
                    {packagge.desc}
                  </p>
                </div>
                <span className="w-full custom-dashed-border my-2"></span>
                <ul
                  className={`w-full flex flex-col justify-center items-start gap-2 lg:gap-3 py-3 ${packagge.type === "popular" ? "text-gray-300" : "text-gray-700"}`}
                >
                  {packagge.points.map((point, index) => {
                    return (
                      <li
                        key={index}
                        className="flex justify-center items-center gap-2 lg:gap-3"
                      >
                        <CheckCircleIcon className="text-green-500" />
                        <span className="font-sm text-sm">{point}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href={
                    packagge.type === "ordinary"
                      ? "/?formService=Not%20Sure#contact"
                      : packagge.type === "popular"
                        ? "/?formService=Business%20Website%20with%20AI#contact"
                        : packagge.type === "custom"
                          ? "/#contact"
                          : "#"
                  }
                  className="px-3 py-2 lg:px-6 lg:py-3 rounded-3xl bg-white border border-gray-300 hover:bg-gray-200 hover:border-gray-500 text-black"
                >
                  {packagge.type === "custom" ? "Contact Me" : "Get Started"}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="w-full flex justify-start items-center text-center text-sm text-gray-500 mt-4 max-w-2xl mx-auto leading-relaxed">
        * Prices are in {currCurrency} and are subject to change without notice
        based on project type, complexity, time requirements, required
        specialized tools, or prevailing market conditions.
      </p>
    </section>
  );
};

export default Pricing;
