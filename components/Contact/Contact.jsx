"use client";

import Image from "next/image";
import { useJumbleText } from "@/hooks/useJumbleText";
import { useHoverJumble } from "@/hooks/useHoverJumble";

const Contact = () => {
  const { displayText: line1, containerRef: ref1 } = useJumbleText("Book a discovery", 30);
  const { displayText: line2, containerRef: ref2 } = useJumbleText("call to discuss what", 30);
  const { displayText: line3, containerRef: ref3 } = useJumbleText("AI can bring to your", 30);
  const { displayText: line4, containerRef: ref4 } = useJumbleText("business", 30);

  const { displayText: contactText, containerRef: contactRef } = useHoverJumble("Contact Sales", 30);
  const { displayText: consultText, containerRef: consultRef } = useHoverJumble("Book a consultation", 30);

  return (
    <section id="getInTouch" className="text-black py-[70px] sm:px-7 px-3">
      <div
        data-mobile-clip
        className="max-w-[1920px] w-full bg-[#018d6b] py-10 mx-auto min-h-96"
      >
        {/* Responsive clip paths */}
        <style jsx>{`
          /* Default (desktop) */
          [data-mobile-clip] {
            clip-path: polygon(7% 0, 100% 0, 100% 84%, 94% 100%, 0 100%, 0 18%);
          }

          /* Tablet (<=1200px) */
          @media (max-width: 1200px) {
            [data-mobile-clip] {
              clip-path: polygon(4% 0, 100% 0, 100% 90%, 96% 100%, 0 100%, 0 10%);
              padding-bottom: 4rem;
            }
          }

          /* Mobile (<=768px) */
          @media (max-width: 768px) {
            [data-mobile-clip] {
              clip-path: polygon(2% 0, 100% 0, 100% 95%, 98% 100%, 0 100%, 0 5%);
              padding-bottom: 5rem;
            }
          }
        `}</style>

        <div className="justify-between block lg:flex sm:p-0 p-5">
          {/* Left Text Section */}
          <div className="mt-auto sm:ml-8">
            <p className="font-semibold text-white sm:text-xl text-base">Get in touch</p>

            <div className="text-white lg:text-[56.9px] !leading-[0.9] md:text-[54px] sm:text-5xl text-2xl mt-12">
              <span ref={ref1} className="block">{line1}</span>
              <span ref={ref2} className="block mt-1">{line2}</span>
              <span ref={ref3} className="block mt-1">{line3}</span>
              <span ref={ref4} className="block mt-1">{line4}</span>
            </div>
          </div>

          {/* Right Form Section */}
          <div className="lg:mr-24 p-0 md:p-10 lg:p-0 sm:mt-4 mt-9 lg:max-w-[40%] w-full">
            <form>
              <div className="w-full">
                {/* Name Input */}
                <div className="lg:max-w-[48.9%]">
                  <div className="relative w-full">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder=" "
                      className="peer w-full px-3 pt-4 pb-2 border-b-[1px] border-[#f6faf9a8] rounded-md bg-[#76b4a529] text-white focus:outline-none focus:border focus:border-white"
                    />
                    <label
                      htmlFor="name"
                      className="absolute left-3 top-2 text-xs transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base text-white peer-focus:top-[0.2rem] peer-focus:text-sm"
                    >
                      Your name<span className="text-white">*</span>
                    </label>
                  </div>
                </div>

                {/* Email + Business */}
                <div className="md:flex my-2 gap-3 block">
                  <div className="relative w-full">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder=" "
                      className="peer w-full px-3 pt-4 pb-2 border-b-[1px] border-[#f6faf9a8] rounded-md bg-[#76b4a529] text-white focus:outline-none focus:border focus:border-white"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-3 top-2 text-xs transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base text-white peer-focus:top-[0.2rem] peer-focus:text-sm"
                    >
                      email@email.com<span className="text-white">*</span>
                    </label>
                  </div>

                  <div className="relative w-full">
                    <input
                      type="text"
                      id="business"
                      name="business"
                      required
                      placeholder=" "
                      className="peer w-full px-3 pt-4 pb-2 border-b-[1px] border-[#f6faf9a8] rounded-md bg-[#76b4a529] text-white focus:outline-none focus:border focus:border-white"
                    />
                    <label
                      htmlFor="business"
                      className="absolute left-3 top-2 text-xs transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base text-white peer-focus:top-[0.2rem] peer-focus:text-sm"
                    >
                      Business name<span className="text-white">*</span>
                    </label>
                  </div>
                </div>

                {/* Message */}
                <div className="relative w-full">
                  <textarea
                    id="message"
                    name="message"
                    placeholder=" "
                    className="peer max-h-[200px] min-h-[80px] w-full px-3 pt-5 pb-2 border-b-[1px] border-[#f6faf9a8] rounded-md bg-[#76b4a529] text-white focus:outline-none focus:border focus:border-white"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-3 top-2 text-xs transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base text-white peer-focus:top-[0.2rem] peer-focus:text-sm"
                  >
                    Message<span className="text-white"> (optional)</span>
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  ref={contactRef}
                  className="font-medium mt-5 sm:text-xl text-base text-white flex gap-2 relative group"
                >
                  <span aria-hidden="true">{contactText}</span>
                  <Image src="/images/right_arrow.svg" alt="right-arrow" width={25} height={25} />
                </button>
              </div>
            </form>

            {/* OR Divider */}
            <div className="flex items-center gap-6 text-teal-400/80 my-9">
              <div>or</div>
              <div className="h-px bg-teal-400/80 flex-1" />
            </div>

            {/* Book Consultations */}
            <button
              className="font-medium pl-1 pr-1 flex sm:text-xl text-base gap-2 relative group text-white hover:text-black"
              ref={consultRef}
            >
              <span aria-hidden="true">{consultText}</span>
              <Image
                src="/images/right_arrow.svg"
                alt="right-arrow"
                width={25}
                height={25}
                className="group-hover:invert"
              />
              <span className="absolute inset-0 bg-white transition-all duration-300 group-hover:w-full w-0 h-full z-[-1] origin-right"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
