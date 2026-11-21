import React from "react";

const Services = () => {
  const allServices = [
    {
      title: "High-Converting Business Websites",
      desc: "Modern, fast, and mobile-optimized websites designed to turn visitors into leads and customers.",
      points: [
        "✔ Landing pages & business websites",
        "✔ Lead capture & contact forms",
        "✔ SEO-ready & fast performance",
      ],
    },
    {
      title: "AI Chatbots & Automation",
      desc: "Smart AI systems that handle customer queries, qualify leads, and automate business interactions 24/7.",
      points: [
        "✔ AI chatbot integration",
        "✔ Automated lead qualification",
        "✔ 24/7 customer interaction",
      ],
    },
    {
      title: "Custom Web Apps & SaaS MVPs",
      desc: "Scalable web applications built for startups and businesses to launch, test, and grow faster.",
      points: [
        "✔ Admin dashboards & user systems",
        "✔ API integrations",
        "✔ MVP development & scaling ",
      ],
    },
  ];
  return (
    <section
      id="services"
      className="w-full h-auto lg:h-full flex flex-col justify-center items-center gap-5 lg:gap-10 bg-white px-8 py-3 lg:px-16 lg:py-5"
    >
      <div className="w-full flex flex-col justify-center items-center gap-2 lg:gap-3">
        <h2 className="text-black font-bold text-xl lg:text-3xl">
          What I Can Build For Your Business
        </h2>
        <p className="text-black font-normal">
          From high-converting websites to AI-powered automation - everything
          designed to help you get more leads and grow faster.
        </p>
      </div>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-8 text-left">
        {allServices.map((service, index) => {
          return (
            <div
              key={index}
              onClick={() =>
                window.open(
                  `${process.env.NEXT_PUBLIC_PERSONAL_WEBSITE}`,
                  "_blank",
                )
              }
              className="p-4 lg:p-6 border border-gray-400 rounded-xl shadow-sm hover:bg-gray-100 hover:border-gray-300 hover:shadow-2xl transition hover:lg:scale-110 duration-300 cursor-pointer"
            >
              <h3 className="text-lg lg:text-xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-1 lg:mt-3 text-gray-600">{service.desc}</p>
              <ul className="mt-2 lg:mt-4 text-sm text-gray-500 space-y-1">
                {service.points.map((point, index) => {
                  return <li key={index}>{point}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
