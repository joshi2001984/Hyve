"use client";

import React, { useState, useEffect } from "react";
import { useJumbleText } from "@/hooks/useJumbleText";

const HeroSecond = () => {
  const totalFrames = 151;
  const robotFrames = Array.from(
    { length: totalFrames },
    (_, i) => `/robot1/robot-${i + 1}.png`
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

        if (imagesLoaded === 10) {
          setAnimationStarted(true);
        }
      };
    });
  }, []);

  // animate robot frames
  useEffect(() => {
    if (!animationStarted) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % loadedImages.length);
    }, 50); // ⚡ faster speed like insightx

    return () => clearInterval(interval);
  }, [animationStarted, loadedImages.length]);

  // 👇 scramble effect for hero paragraph
  const { displayText: line1, containerRef: ref1 } = useJumbleText(
    "We build AI assistants",
    30
  );
  const { displayText: line2, containerRef: ref2 } = useJumbleText(
    "customized to your team's",
    30
  );
  const { displayText: line3, containerRef: ref3 } = useJumbleText(
    "unique requirements",
    30
  );

  return (
    <section
      id="secondsection"
      className="relative w-full max-w-[1920px] mx-auto text-white"
    >
      {/* Video Background */}
      <div className="relative w-full">
        <video
          src="/images/second-section-video.webm"
          autoPlay
          loop
          muted
          className="absolute w-full sm:w-[88%] right-0 z-100 top-0"
        >
          Sorry, your browser does not support the video tag.
        </video>
      </div>

      {/* Overlay Image */}
      <div className="relative my-20 z-20 container mx-auto px-3 sm:px-7 max-w-[1920px]">
        <img
          src={robotFrames[currentFrame]}
          alt="Overlay"
          className="w-full relative z-10"
        />
      </div>

      {/* Text Content */}
      <div className="mx-auto max-w-2xl text-[#F6FAF9] sm:pb-[200px] pb-5 relative z-30">
        <div className="text-left mt-50 lg:pt-7 px-3 sm:px-3">
          <p className="font-medium sm:text-lg text-xs">
            Efficient automation requires specialization
          </p>

          <div className="sm:text-5xl lg:text-[56px] text-4xl mt-5">
            <span ref={ref1} className="block whitespace-pre-wrap">
              {line1}
            </span>
            <span ref={ref2} className="block whitespace-pre-wrap">
              {line2}
            </span>
            <span ref={ref3} className="block whitespace-pre-wrap">
              {line3}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSecond;
