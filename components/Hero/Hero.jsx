"use client";
import React, { useState, useEffect } from "react";
import { useHoverJumble } from "@/hooks/useHoverJumble";

const Hero = () => {
  const words = ["efficient", "automated", "customized"];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);


  // Typing animation
  useEffect(() => {
    const currentWord = words[wordIndex];
    let typingSpeed = isDeleting ? 80 : 150;

    const timeout = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      if (!isDeleting && displayedText === currentWord) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, wordIndex, words]);

 const { displayText: consultText, containerRef: consultRef } =
    useHoverJumble("Book a consultation", 30);
  const { displayText: scrollText, containerRef: scrollRef } =
    useHoverJumble("Scroll", 30);

  return (
    <section
      id="top"
      className="max-w-[1920px] w-full sm:px-7 px-2 mx-auto container bg-black"
    >
      {/* Main Heading */}
      <h1 className="xl:text-[88px] md:text-[66px] text-4xl  md:mb-[70px] leading-[0.9] text-[#F6FAF9]">
        We use <span className="font-medium">AI</span> <br />
        to build{" "}
        <span className="Banner_moving_text__EdOK2">
          <span className="sm:inline-block block text-[#018d6b]">
            {displayedText}
            <span className="font-bold">|</span>
          </span>
        </span>{" "}
        <br className="sm:block hidden" />
        systems
      </h1>

      {/* Buttons / Links */}
    <div className="flex flex-row justify-between">
  {/* Book a Consultation */}
  <a
    href="#getInTouch"
    ref={consultRef}
    className="font-medium pl-1 pr-1 flex sm:text-xl text-base gap-2 relative group text-[#018d6b] "
  >
    <span className="relative z-10">{consultText}</span>
    <img
      alt="down-arrow"
      loading="lazy"
      width="25"
      height="25"
      src="/images/down_arrow.svg"
      className="relative z-10   transition duration-300 lg:w-[18px] xl:w-[25px]"
    />
    {/* bg slides from right */}
    <span className="absolute inset-0 bg-white transition-all duration-500 group-hover:w-full w-0 h-full z-0 origin-right"></span>
  </a>

  {/* Scroll */}
<a
  href="#serviceSection"
  ref={scrollRef}
  className="font-medium pl-1 pr-1 flex sm:text-xl text-base gap-2 relative group text-white hover:text-black"
>
  <img
    alt="scroll-arrow"
    loading="lazy"
    width="10"
    height="20"
    src="/images/scroll_down.svg"
    className="relative z-10 invert transition duration-300 group-hover:invert-0 animate-bounce"
  />
  <span className="relative z-10">{scrollText}</span>
  {/* bg slides from left */}
  <span className="absolute inset-0 bg-white transition-all duration-500 group-hover:w-full w-0 h-full z-0 origin-left"></span>
</a>


</div>

    </section>
  );
};

export default Hero;
