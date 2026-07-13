"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ComparisonSection() {
  const containerRef = useRef(null);
  
  const rowPhoneRef = useRef(null);
  const rowLaptopRef = useRef(null);
  const rowTrendRef = useRef(null);
  const rowBrickRef = useRef(null);

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 65%",
        end: "bottom 35%",
        toggleActions: "play none none reverse",
      }
    });

    // 1. Text entrance (Slower, more majestic)
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );

    // 2. Rows enter (Slowed down)
    tl.fromTo([rowPhoneRef.current, rowLaptopRef.current, rowTrendRef.current, rowBrickRef.current],
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1.2, stagger: 0.28, ease: "power2.out" },
      "-=0.2"
    );

    // 3. Competitor decay blur-out (Slower decay transitions)
    tl.to(rowPhoneRef.current, {
      opacity: 0.1,
      filter: "blur(3.5px) grayscale(100%)",
      duration: 1.8,
      ease: "power2.inOut"
    }, "+=0.4")
    .to(rowLaptopRef.current, {
      opacity: 0.1,
      filter: "blur(3.5px) grayscale(100%)",
      duration: 1.8,
      ease: "power2.inOut"
    }, "-=1.2")
    .to(rowTrendRef.current, {
      opacity: 0.05,
      filter: "blur(5px) grayscale(100%)",
      duration: 1.6,
      ease: "power2.in"
    }, "-=1.0");

    // 4. Highlight The Brick
    tl.to(rowBrickRef.current, {
      borderColor: "rgba(232, 96, 28, 0.4)",
      boxShadow: "0 0 35px rgba(181, 69, 27, 0.15)",
      backgroundColor: "rgba(181, 69, 27, 0.03)",
      duration: 1.2,
      ease: "power2.out"
    }, "-=0.5");

  }, []);

  return (
    <section
      id="lifespan"
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#0A0A0A] flex flex-col justify-center py-24 px-6 md:px-16 lg:px-24 z-10 overflow-hidden bg-grid"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full spotlight pointer-events-none -z-10 opacity-70"></div>

      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <h2
            ref={titleRef}
            className="font-sans font-black text-4xl sm:text-6xl uppercase text-white tracking-tight leading-none mb-4"
          >
            SOME PRODUCTS DEPRECIATE.
          </h2>
          <p
            ref={subtitleRef}
            className="font-sans text-[#E8601C] tracking-[0.25em] uppercase text-xs sm:text-sm font-semibold"
          >
            This one endures.
          </p>
        </div>

        {/* Comparison Grid Table */}
        <div className="w-full flex flex-col border border-white/5 rounded-[8px] overflow-hidden bg-[#050505] shadow-[0_30px_70px_rgba(0,0,0,0.85)]">
          
          {/* Header row */}
          <div className="grid grid-cols-3 border-b border-white/5 text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase text-white/40 p-6 bg-[#080808]">
            <div>PRODUCT</div>
            <div>LIFESPAN</div>
            <div className="text-right md:text-left">FATE</div>
          </div>

          {/* Smartphone row */}
          <div
            ref={rowPhoneRef}
            className="grid grid-cols-3 border-b border-white/5 p-6 text-sm sm:text-base font-medium tracking-wide text-white/80 transition-all duration-350"
          >
            <div className="flex items-center font-bold text-white">Smartphone</div>
            <div className="flex items-center text-white/50">3 Years</div>
            <div className="text-right md:text-left text-white/40 flex items-center justify-end md:justify-start">
              Fades, cracks, obsolete
            </div>
          </div>

          {/* Laptop row */}
          <div
            ref={rowLaptopRef}
            className="grid grid-cols-3 border-b border-white/5 p-6 text-sm sm:text-base font-medium tracking-wide text-white/80 transition-all duration-350"
          >
            <div className="flex items-center font-bold text-white">Laptop</div>
            <div className="flex items-center text-white/50">5 Years</div>
            <div className="text-right md:text-left text-white/40 flex items-center justify-end md:justify-start">
              Fades, overheats, forgotten
            </div>
          </div>

          {/* Trend row */}
          <div
            ref={rowTrendRef}
            className="grid grid-cols-3 border-b border-white/5 p-6 text-sm sm:text-base font-medium tracking-wide text-white/80 transition-all duration-350"
          >
            <div className="flex items-center font-bold text-white">Fad / Trend</div>
            <div className="flex items-center text-white/50">1 Year</div>
            <div className="text-right md:text-left text-white/40 flex items-center justify-end md:justify-start font-mono text-xs">
              Evaporates instantly
            </div>
          </div>

          {/* The Brick row */}
          <div
            ref={rowBrickRef}
            className="grid grid-cols-3 p-6 text-sm sm:text-lg font-bold tracking-wide text-white bg-transparent border-2 border-transparent transition-all duration-500 rounded-b-[8px]"
          >
            <div className="flex items-center text-[#E8601C] uppercase tracking-wider font-extrabold gap-2">
              <span className="w-2.5 h-1.5 bg-[#E8601C] rounded-[1px]"></span>
              The Brick
            </div>
            <div className="flex items-center text-white">Generations</div>
            <div className="text-right md:text-left text-[#E8601C] flex items-center justify-end md:justify-start tracking-wider uppercase text-xs sm:text-sm font-black">
              Stays. Glows.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
