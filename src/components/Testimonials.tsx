import React from "react";
import { Quote } from "lucide-react";
const Testimonials = () => {
  const allPBT = [
    {
      project: "Business Website System",
      desc: "Designed and developed a high-converting business website focused on performance, responsiveness, and lead generation.",
    },
    {
      project: "AI Chatbot Integration",
      desc: "Built and integrated an AI chatbot capable of handling user queries, guiding visitors, and automating interactions in real time.",
    },
    {
      project: "Full-Stack Application",
      desc: "Developed a full-stack web application with clean architecture, API handling, and scalable backend structure.",
    },
  ];
  return (
    <section className="w-screen h-auto lg:h-[50vh] flex flex-col justify-center items-center gap-3 lg:gap-5 bg-white box-border px-8 py-3 lg:px-16 lg:py-5">
      <div className="w-full flex flex-col justify-center items-center gap-2 lg:gap-3">
        <h3 className="text-black text-start lg:text-center font-bold text-xl lg:text-3xl">
          What Clients Say
        </h3>
        <p className="text-black text-start lg:text-center font-normal">
          Feedback from projects and collaborations.
        </p>
      </div>
      <div className="w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-20 z-10 bg-linear-to-r from-white to-transparent" />

        {/* RIGHT FADE */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-20 lg:w-20 z-10 bg-linear-to-l from-white to-transparent" />
        <ul className="flex gap-5 lg:gap-8 w-max animate-marquee hover:[animation-play-state:paused]">
          {[...allPBT, ...allPBT, ...allPBT].map((pbt, index) => {
            return (
              <li
                key={index}
                className="min-w-[320px] max-w-[320px] bg-gray-100 flex flex-col justify-between items-center gap-3 px-3 py-2 lg:px-5 lg:py-3 border border-gray-300 rounded-3xl"
              >
                <span className="w-full flex justify-start font-bold text-3xl text-blue-500 ">
                  <Quote fill="currentColor" className="-rotate-180" />
                </span>
                <p className="font-normal text-lg">{pbt.desc}</p>
                <span className="w-full flex justify-start font-normal text-sm">
                  Project -{" "}
                  <span className="font-light text-gray-500">
                    {pbt.project}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
