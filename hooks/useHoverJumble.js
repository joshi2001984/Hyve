"use client";
import { useState, useRef, useEffect } from "react";

export const useHoverJumble = (text, speed = 50) => {
  const [displayText, setDisplayText] = useState(text);
  const containerRef = useRef(null);

  // Shuffle a single word
  const shuffleWord = (word) => {
    const arr = word.split("");
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join("");
  };

  // Animate scrambling of a sentence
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

  // Add hover listener
  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const handleMouseEnter = () => animateScramble(text);
    el.addEventListener("mouseenter", handleMouseEnter);
    return () => el.removeEventListener("mouseenter", handleMouseEnter);
  }, [text, speed]);

  return { displayText, containerRef };
};
