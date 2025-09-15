"use client";

import Link from "next/link";
import Image from "next/image";
import { FooterLinks } from "@/constant/FooterLinks";
import { useHoverJumble } from "@/hooks/useHoverJumble";

const Footer = () => {
  return (
    <footer className="bg-[#121417] text-white py-30 px-6 md:px-12 lg:px-20">
      <div className="max-w-10xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-50">
        {/* Left Section with Logo */}
        <div>
          <Image
            src="/images/logo.svg"
            alt="HYVE Systems Logo"
            width={140}
            height={70}
            priority
          />
          <p className="mt-[5rem] text-4xl font-medium leading-snug max-w-sm">
            Upgrade Your Business <br /> with AI Automation
          </p>
        </div>

        {/* Middle Section */}
        <div className="flex flex-col gap-4">
          {FooterLinks.map((link) => {
            const { displayText, containerRef } = useHoverJumble(
              link.label,
              20
            );

            return (
              <div key={link.id} className="relative group inline-block w-fit">
                <Link
                  href={`#${link.url}`}
                  className="relative z-10 flex items-center gap-1 px-1"
                  ref={containerRef}
                >
                  <span
                    className={`transition-all duration-300 text-[1rem] cursor-pointer hover:text-black ${
                      link.isSpecial ? "text-green-500" : "text-white"
                    }`}
                  >
                    {displayText}
                  </span>

                  {/* Arrow for Book a consultation */}
                  {link.isSpecial && (
                    <Image
                      src="/images/down_arrow.svg"
                      alt="arrow"
                      width={14}
                      height={14}
                      className="ml-1 rotate-180 transition-all duration-300"
                    />
                  )}
                </Link>

                {/* Hover background animation */}
                <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
              </div>
            );
          })}
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-10 text-[1rem]">
          {/* Email with hover bg + jumble */}
          {(() => {
            const { displayText, containerRef } = useHoverJumble(
              "jordan@hyve.systems",
              10
            );
            return (
              <Link
                href="mailto:jordan@hyve.systems"
                ref={containerRef}
                className="relative group w-fit"
              >
                <span className="relative z-10 text-green-500 cursor-pointer">
                  {displayText}
                </span>
                <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
              </Link>
            );
          })()}

          <p className="font-semibold">
            3423 Piedmont Rd NE, Atlanta, GA 30305
          </p>
          <p className="text-gray-400 text-sm mt-6 hidden md:block">
            HYVE.SYSTEMS © All Rights Reserved
          </p>
        </div>
      </div>

      {/* Mobile bottom alignment */}
      <div className="mt-10 md:hidden text-gray-400 text-sm text-center">
        HYVE.SYSTEMS © All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
