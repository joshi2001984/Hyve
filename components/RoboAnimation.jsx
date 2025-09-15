"use client";
import React, { useState, useEffect, useRef } from "react";

const RoboAnimation = ({
  folder,
  totalFrames,
  speed = 80,       // lower = faster
  preloadCount = 5, // how many frames to load before start
  className = "",
}) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const frames = useRef([]); // keep frames in memory without re-render
  const animationRef = useRef(null);
  const frameRef = useRef(0);
  const directionRef = useRef(1);

  // Preload frames
  useEffect(() => {
    let loadedCount = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `/${folder}/robot-${i + 1}.png`;

      if (i < preloadCount) {
        img.onload = () => {
          loadedCount++;
          if (loadedCount === preloadCount) {
            setLoaded(true);
          }
        };
      }

      frames.current[i] = img.src;
    }
  }, [folder, totalFrames, preloadCount]);

  // Animate frames with requestAnimationFrame
  useEffect(() => {
    if (!loaded) return;

    let lastTime = 0;

    const animate = (time) => {
      if (time - lastTime > speed) {
        lastTime = time;

        frameRef.current += directionRef.current;
        if (frameRef.current >= totalFrames - 1) {
          directionRef.current = -1;
          frameRef.current = totalFrames - 2;
        } else if (frameRef.current <= 0) {
          directionRef.current = 1;
          frameRef.current = 1;
        }

        setCurrentFrame(frameRef.current);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [loaded, totalFrames, speed]);

  return (
    <div className={className}>
      {!loaded ? (
      <img
        src={`/${folder}/robot-1.png`}
        alt="loading..."
        className="w-full"
        style={{ opacity: 1 }}
      />
    ) : (
      <img
        src={frames.current[currentFrame]}
        alt="Robot Animation"
        className="w-full"
        style={{
          opacity: 1,
          imageRendering: "crisp-edges",
          position: "relative",
          zIndex: 20,
        }}
      />
    )}    </div>
  );
};

export default RoboAnimation;
