"use client";
import React, { useState, useEffect } from "react";
import { useJumbleText } from "@/hooks/useJumbleText";

const VirtualBenefit = () => {
  const benefits = [
    {
      titleTop: "Reduced",
      titleBottom: "Costs & Time",
      img: "/images/virtual1.svg",
      alt: "Reduced costs and time",
    },
    {
      titleTop: "Streamlined",
      titleBottom: "Processes",
      img: "/images/virtual2.svg",
      alt: "Streamlined processes",
    },
    {
      titleTop: "Amplified",
      titleBottom: "Efficiency",
      img: "/images/virtual3.svg",
      alt: "Amplified efficiency",
    },
    {
      titleTop: "Reduction in",
      titleBottom: "Manual Errors",
      img: "/images/virtual4.svg",
      alt: "Reduction in manual errors",
    },
  ];

  // Typing effect
  const words = ["Employees", "Owners", "Organizations"];
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let typingSpeed = 150;

    const handleTyping = () => {
      if (!isDeleting && charIndex < currentWord.length) {
        setText((prev) => prev + currentWord[charIndex]);
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setText((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1000);
        return;
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }
    };

    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <section id="benefit" className="max-w-[1200px] mx-auto px-5">
      {/* Heading with typing effect */}
      <div className="relative mx-auto flex">
        <div className="inline-block lg:mx-auto md:px-5 lg:text-8xl md:text-[66px] text-5xl py-[70px] leading-tight">
          <span className="font-bold">AI</span>
          <br />
          virtual assistants
          <br />
          for
          <span className="ml-2 inline-block">
            <span className="sm:inline-block block font-medium text-[#018d6b]">
              {text}
              <span className="font-bold animate-pulse">|</span>
            </span>
          </span>
        </div>
      </div>

      {/* Benefits section */}
      <div className="relative mx-auto">
        <div className="lg:grid grid-cols-4 sm:p-auto p-5 lg:p-0 gap-4 items-start">
          {/* Left title */}
          <div>
            <p className="text-black font-medium sm:text-lg text-base lg:mb-auto mb-5">
              Benefits:
            </p>
          </div>

          {/* Grid of benefits */}
           <div className="col-span-2">
            <div className="grid grid-cols-2 border border-[#e5e7eb]">
              {benefits.map((benefit, idx) => {
               
                const { displayText: titleTopText, containerRef: titleTopRef } = useJumbleText(benefit.titleTop, 20);
                const { displayText: titleBottomText, containerRef: titleBottomRef } = useJumbleText(benefit.titleBottom, 20);

                return (
                  <div
                    key={idx}
                    className={`relative border-[#e5e7eb] w-full min-h-[120px] overflow-hidden
                      ${idx % 2 === 0 ? "border-r" : ""} ${idx < benefits.length - 2 ? "border-b" : ""}`}
                  >
                    <article className="h-full flex flex-col justify-between">
                      {/* Image */}
                      <div className="absolute right-0 top-0 w-[50%] h-full pointer-events-none overflow-hidden">
                        <img
                          src={benefit.img}
                          alt={benefit.alt}
                          className="absolute top-[-30%] right-[-30%] w-[200px] h-auto opacity-80"
                        />
                      </div>

                      {/* Text with scramble */}
                      <div className="text-black ps-[20px] py-6 relative z-10 max-w-[60%]">
                        <span ref={titleTopRef} className="block whitespace-pre-wrap leading-snug">
                          {titleTopText}
                        </span>
                        <span ref={titleBottomRef} className="block whitespace-pre-wrap leading-snug">
                          {titleBottomText}
                        </span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Empty spacer */}
          <div className="col-span-1" />
        </div>
      </div>
    </section>
  );
};

export default VirtualBenefit;
