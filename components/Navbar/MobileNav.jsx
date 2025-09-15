"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiMenu, HiX } from "react-icons/hi";
import { NavLinks } from "@/constant/NavLinks";

const MobileNav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Detect scroll for blur effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section highlight
  useEffect(() => {
    const sections = NavLinks.map((link) =>
      document.getElementById(link.url)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -60; // account for fixed navbar
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <nav
      className={`lg:hidden fixed w-full z-[999] transition-all duration-300`}
      style={
        scrolled
          ? {
              backdropFilter: "blur(6px) saturate(180%)",
              WebkitBackdropFilter: "blur(6px) saturate(180%)",
              backgroundColor: "rgba(26,26,26,0.3)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }
          : {}
      }
    >
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          className="flex items-center gap-2"
        >
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={140}
            height={60}
            className="max-w-full h-auto"
          />
          <span className="w-2 h-6 bg-white animate-blink-smooth"></span>
        </a>

        {/* Hamburger */}
        <HiMenu
          className="w-8 h-8 cursor-pointer text-white"
          onClick={() => setMobileOpen(true)}
        />
      </div>

      {/* Slide-in menu */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-[#171a1f] transform transition-transform duration-500 z-50 overflow-hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-700">
          {/* Logo inside menu */}
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "hero")}
            className="flex items-center gap-2"
          >
            <Image
              src="/images/logo.svg"
              alt="Logo"
              width={120}
              height={50}
              className="max-w-full h-auto"
            />
            <span className="w-2 h-6 bg-white animate-blink-smooth"></span>
          </a>

          {/* Close button */}
          <HiX
            className="w-8 h-8 cursor-pointer text-white"
            onClick={() => setMobileOpen(false)}
          />
        </div>

        {/* Links */}
        <div className="flex flex-col items-start gap-4 px-4 sm:px-6 mt-6 w-full">
          {NavLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.url}`}
              onClick={(e) => handleClick(e, link.url)}
              className={`w-full block text-base sm:text-lg border-b border-gray-700 py-3 font-medium truncate transition-colors duration-300 ${
                activeSection === link.url ? "text-[#00c6ff]" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;
