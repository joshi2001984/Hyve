"use client";
import React from "react";
import { useJumbleText } from "@/hooks/useJumbleText";

const ApplicationsSection = () => {
  const examples = [
    {
      title: "E-commerce",
      description:
        "Improve customer service, optimize inventory management, personalize marketing efforts, and streamline order processing.",
    },
    {
      title: "Finance",
      description:
        "Optimize portfolio management, risk analysis, and personalized financial advice, enhancing the quality of services and client satisfaction.",
    },
    {
      title: "Healthcare",
      description:
        "Enhance patient scheduling, automate billing processes, improve diagnostics, and streamline electronic health record management.",
    },
    {
      title: "Manufacturing",
      description:
        "Streamline quality control, equipment maintenance reporting, production planning, and forecasting for exponential business efficiencies.",
    },
    {
      title: "Advertising",
      description:
        "Optimize ad targeting, content personalization, and social media management, leading to better results for clients.",
    },
    {
      title: "Real Estate",
      description:
        "Facilitate lead generation, property matching, and client communication, improving the overall efficiency of the business.",
    },
    {
      title: "Logistics",
      description:
        "Improve route optimization, inventory management and demand forecasting, streamlining supply chain processes.",
    },
    {
      title: "Legal",
      description:
        "Optimize legal research, archival processes, case review and client management with a specialized system to automate firm processes.",
    },
  ];

  // 👇 Scramble effect for headings
  const { displayText: heading1, containerRef: headingRef1 } =
    useJumbleText("Applications", 50);
  const { displayText: heading2, containerRef: headingRef2 } =
    useJumbleText("in any industry", 50);

  return (
    <section
      id="application"
      className="max-w-[1920px] w-full text-[#171a1f] sm:px-7 pt-[70px] mx-auto px-3 container"
    >
      <div
        className="bg-[#e1ece9] lg:py-20 py-10 rounded-tr-[10px] rounded-bl-[10px]"
        style={{
          clipPath: "polygon(7% 0, 100% 0, 100% 94%, 94% 100%, 0 100%, 0 7%)",
        }}
      >
         <style jsx>{`
    @media (max-width: 640px) {
      div[data-mobile-clip] {
        clip-path: polygon(8% 0, 100% 0, 100% 99%, 95% 100%, 0 100%, 1% 1%);
      }
    }
  `}</style>
        <div className="flex flex-col sm:mt-12 mt-3 ml-6 sm:ml-12 lg:pl-64 sm:pr-5 sm:gap-20 gap-12">
          {/* Headings */}
          <div className="relative">
            <div
              className="lg:absolute static"
              style={{ left: "-15%", bottom: "5%" }}
            >
              <p className="lg:font-bold sm:text-xl text-sm">
                Practical
                <br />
                examples:
              </p>
            </div>
            <div
              ref={headingRef1}
              className="lg:text-7xl md:text-[65px] text-5xl lg:mt-0 mt-10"
            >
              {heading1}
            </div>
            <div
              ref={headingRef2}
              className="lg:text-7xl md:text-[65px] text-5xl"
            >
              {heading2}
            </div>
          </div>

          {/* Examples Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {examples.map((item, idx) => {
              const { displayText, containerRef } = useJumbleText(
                item.description,
                30
              );

              return (
                <div key={idx} className="flex flex-col items-baseline gap-4">
                  <div className="border-black border rounded-lg p-2 sm:text-[1.2rem] text-sm lg:font-semibold">
                    <p>{item.title}</p>
                  </div>
                  <div
                    ref={containerRef}
                    className="sm:text-15 leading-[1.2] text-sm"
                  >
                    {displayText}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="flex flex-col items-baseline gap-4 justify-start">
            <a className="font-medium hidden lg:flex lg:text-xs xl:text-lg gap-2 relative group text-[#018d6b] hover:text-black">
              Book a consultation
              <img
                alt="down-arrow"
                loading="lazy"
                width="25"
                height="25"
                src="/images/down_arrow.svg"
                className="lg:w-[18px] xl:w-[25px]"
              />
              <span className="absolute inset-0 bg-white transition-all duration-300 group-hover:w-full w-0 h-full z-[-1] origin-right"></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationsSection;
