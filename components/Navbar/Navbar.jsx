"use client";
import {useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "@/constant/NavLinks";
import { useHoverJumble } from "@/hooks/useHoverJumble";

const Navbar = () => {
  const [navColor, setNavColor] = useState("white");
  const [scrolled, setScrolled] = useState(false);
  // Change navbar text color on scroll
 useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    // Add event listener only on client
    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <nav
      className={`hidden lg:flex fixed w-full z-[999] transition-all duration-300 items-center justify-between px-8 h-[7vh] top-0`}
      style={
        scrolled
          ? {
              color: navColor,
              backdropFilter: "blur(4px) saturate(180%)",
              WebkitBackdropFilter: "blur(16px) saturate(180%)",
              backgroundColor: "rgba(26, 26, 26, 0.2)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              paddingTop: "15px",
              paddingBottom: "15px",
            }
          : { color: navColor }
      }
    >
      {/* Logo + blinking line */}
      <a className="flex items-center gap-2" href='#hero'>
        <Image src="/images/logo.svg" alt="Logo" width={200} height={100} />
        <span className="w-2 h-6 bg-white animate-blink-smooth"></span>
      </a>

      {/* Nav Links */}
      <div className="flex items-center gap-6 relative">
        {NavLinks.map((link) => {
        
          const { displayText, containerRef } = useHoverJumble(link.label, 25);

          return (
            <div
              key={link.id}
              className="group relative flex items-center overflow-hidden"
            >
              <Link  href={`#${link.url}`}>
                <span
                  ref={containerRef}
                  className={`relative z-10 font-medium cursor-pointer px-3 py-1 transition-colors duration-300 ${
                    navColor === "white"
                      ? "text-white group-hover:text-black"
                      : "text-black group-hover:text-white"
                  }`}
                >
                  {displayText}
                </span>
              </Link>

              {/* Hover background animation */}
              <span
                className={`absolute inset-0 transition-all duration-500 w-0 group-hover:w-full z-0 ${
                  navColor === "white" ? "bg-white" : "bg-black"
                }`}
              ></span>

              {/* Optional arrow for last item */}
              {link.label === "Book a consultation" && (
                <Image
                  src="/images/down_arrow.svg"
                  alt="arrow"
                  className="ml-2 w-4 h-4 object-contain relative z-10"
                  width={12}
                  height={12}
                />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
