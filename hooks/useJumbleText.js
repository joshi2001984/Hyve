"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useJumbleText = (text, speed = 50, start = "top 100%") => {
  const [displayText, setDisplayText] = useState(text);
  const hasAnimated = useRef(false);
  const containerRef = useRef(null);

  // 👇 your same shuffle logic
  const shuffleWord = (word) => {
    const arr = word.split("");
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join("");
  };

  // 👇 your same scramble animation
  const animateScramble = (sentence) => {
    const words = sentence.split(" ");
    words.forEach((word, wordIndex) => {
      let steps = 0;
      const maxSteps = word.length * 2;

      const intervalId = setInterval(() => {
        steps++;
        const scrambledWord = shuffleWord(word);

        setDisplayText((prev) => {
          const prevWords = prev.split(" ");
          prevWords[wordIndex] = scrambledWord;
          return prevWords.join(" ");
        });

        if (steps >= maxSteps) {
          clearInterval(intervalId);
          setDisplayText((prev) => {
            const prevWords = prev.split(" ");
            prevWords[wordIndex] = word; // restore final word
            return prevWords.join(" ");
          });
        }
      }, speed);
    });
  };

  // 👇 replaced only observer with GSAP ScrollTrigger
  useEffect(() => {
    if (!containerRef.current || hasAnimated.current) return;

    const el = containerRef.current;

    ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => {
        if (!hasAnimated.current) {
          hasAnimated.current = true;
          setDisplayText(text);
          animateScramble(text);
        }
      },
    });

    return () => {
      ScrollTrigger.kill();
    };
  }, [text, start, speed]);

  return { displayText, containerRef };
};
