"use client";

import React from "react";
import { useJumbleText } from "@/hooks/useJumbleText";

const steps = [
  { id: "[01]", title: "Research", desc: "Identify automation \n opportunities in your \n business" },
  { id: "[02]", title: "Customize", desc: "Design customized \n workflows" },
  { id: "[03]", title: "Develop", desc: "System integration" },
  { id: "[04]", title: "Deploy", desc: "Employee training" },
  { id: "[05]", title: "Support", desc: "Assist with ongoing \n automation" },
];

const HowItWorks = () => {
  // Scroll-triggered jumble for headings
  const { displayText: line1, containerRef: ref1 } = useJumbleText(
    "We deliver",
    30,
    "top 80%",
    false, // no hover
    true // scroll-triggered
  );
  const { displayText: line2, containerRef: ref2 } = useJumbleText(
    "personalized solutions",
    30,
    "top 80%",
    false,
    true
  );

  return (
    <section
      id="work"
      className="max-w-[1920px] w-full relative mx-auto lg:pt-[140px] py-[70px] px-3 sm:px-7 text-black"
    >
      {/* Header */}
      <div className="lg:grid grid-cols-4 items-end">
        <div>
          <p className="text-[#171A1F] font-bold text-lg lg:mb-auto mb-5">
            How it works:
          </p>
        </div>
        <div className="col-span-3">
          <div className="text-[#171A1F] lg:text-[88px] md:text-[66px] text-5xl leading-[0.9]">
            <span ref={ref1} className="block">{line1}</span>
            <span ref={ref2} className="block mt-2">{line2}</span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="grid lg:grid-cols-4 grid-cols-2 py-[70px] gap-y-10">
        {/* Build Label */}
        <div>
          <p className="border-b border-[#171a1f] pb-4">[Build]</p>
        </div>

        {steps.slice(0, 3).map((step) => (
          <div key={step.id}>
            <p className="border-b border-[#171a1f] pb-4">{step.id}</p>
            <button className="text-sm my-4 border px-3 py-1 rounded-lg border-gray-800">
              {step.title}
            </button>
            <div className="text-lg font-medium whitespace-pre-line">
              {step.desc}
            </div>
          </div>
        ))}

        {/* Deliver Label */}
        <div>
          <p className="border-b border-[#171a1f] pb-4">[Deliver]</p>
        </div>

        {steps.slice(3).map((step) => (
          <div key={step.id}>
            <p className="border-b border-[#171a1f] pb-4">{step.id}</p>
            <button className="text-sm my-4 border px-3 py-1 rounded-full border-gray-800">
              {step.title}
            </button>
            <div className="text-lg font-medium whitespace-pre-line">
              {step.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
