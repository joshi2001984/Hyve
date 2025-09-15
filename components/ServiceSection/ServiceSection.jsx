"use client";
import React, { useState, useEffect } from "react";
import { useJumbleText } from "@/hooks/useJumbleText"; // import hook

const services = [
  { icon: "/images/virtual.svg", title: "Virtual", subtitle: "Assistants" },
  { icon: "/images/nlp.svg", title: "Natural Language", subtitle: "Processing" },
  { icon: "/images/workflow.svg", title: "Workflow", subtitle: "Mapping" },
  { icon: "/images/toolstack.svg", title: "Custome", subtitle: "Toolstacks" },
];

const ServiceSection = () => {
  const totalFrames = 151;
  const robotFrames = Array.from(
    { length: totalFrames },
    (_, i) => `/robot2/robot-${i + 1}.png`
  );

  const [currentFrame, setCurrentFrame] = useState(0);
  const [loadedImages, setLoadedImages] = useState([]);
  const [animationStarted, setAnimationStarted] = useState(false);

  // preload frames
  useEffect(() => {
    let imagesLoaded = 0;
    const imgs = [];

    robotFrames.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        imagesLoaded++;
        imgs[i] = src;
        setLoadedImages([...imgs]);

        if (imagesLoaded === 10) setAnimationStarted(true);
      };
    });
  }, []);

  // animate robot frames
  useEffect(() => {
    if (!animationStarted) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % loadedImages.length);
    }, 100);

    return () => clearInterval(interval);
  }, [animationStarted, loadedImages.length]);

  // 👇 scramble effect for main subheading
  const { displayText: mainHeading, containerRef: mainRef } = useJumbleText(
    "Intelligent systems designed for your business",
    30
  );

  return (
    <section
      id="services"
      className="max-w-[1920px] w-full sm:px-7 px-3 mx-auto lg:grid block grid-cols-2 sm:pt-[170px] sm:pb-[70px] py-14"
    >
      {/* Left Big Heading (Desktop) */}
      <div className="hidden lg:block xl:text-[88px] md:text-[66px] text-[#171A1F] !leading-[0.8] text-4xl">
        <span className="font-bold">AI</span>{" "}
        <span className="inline-block w-[76px] h-[8px] bg-black align-middle"></span>{" "}
        powered <br />
        business <br />
        <span className="sm:text-end text-start w-5/6 block sm:mb-0 mb-10">
          solutions
        </span>
      </div>

      {/* Right Section */}
      <div>
        {/* Animation (Robot Frames) */}
        <div className="ServiceSection_videoBox___XeHr">
          <img
            src={robotFrames[currentFrame]}
            alt="Robot Animation"
            className="w-full"
          />
        </div>

        {/* Mobile Heading */}
        <div className="block lg:hidden xl:text-8xl md:text-[66px] leading-none text-4xl mt-4">
          AI - powered business solutions
        </div>

        {/* Sub Heading with Scramble */}
        <div className="sm:mt-20 mt-10">
          <span className="sm:text-sm text-xs md:text-lg pe-28 mb-5 align-middle">
            Services
          </span>
          <span
            ref={mainRef}
            className="sm:text-4xl md:text-[43px] leading-[1.4] text-3xl sm:pt-auto pt-8 block"
          >
            {mainHeading}
          </span>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-2 gap-9 lg:mt-16 mt-8 md:mt-14">
          {services.map((service, index) => {
            const { displayText: titleText, containerRef: titleRef } = useJumbleText(
              service.title,
              20
            );
            const { displayText: subtitleText, containerRef: subtitleRef } =
              useJumbleText(service.subtitle, 20);

            return (
              <div key={index} className="flex gap-8 sm:items-center items-start">
                <img
                  alt="logo"
                  loading="lazy"
                  width="50"
                  height="25"
                  className="w-[13%]"
                  src={service.icon}
                />
                <div className="sm:text-xl text-xs leading-3">
                  <span ref={titleRef} className="block">
                    {titleText}
                  </span>
                  <br />
                  <span ref={subtitleRef} className="block">
                    {subtitleText}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
