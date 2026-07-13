"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShoppingBag, BookOpen, Star, Plus, Minus } from "lucide-react";
import Brick3D from "@/components/Brick3D";

export default function CtaSection() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const detailsRef = useRef(null);
  const modelRef = useRef(null);
  const buyBtnRef = useRef(null);
  const specsBtnRef = useRef(null);
  const ctaRef = useRef(null);

  const [quantity, setQuantity] = useState(1);
  const [isBought, setIsBought] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // GSAP ScrollTrigger timeline to handle white page transition on scroll (unified 0.0 -> 1.0 duration)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0,
        pin: true,
        anticipatePin: 1,
      },
    });

    // STARK BRIGHT WHITE BACKGROUND TRANSITION
    tl.to(stickyRef.current, {
      backgroundColor: "#FFFFFF",
      duration: 1.0,
      ease: "power2.inOut",
    }, 0)

    // Details translate to black in sync with background shift
    .to(detailsRef.current, {
      color: "#050505",
      duration: 1.0,
      ease: "power2.inOut",
    }, 0)
    
    // Update specifications button border/color to black contrast
    .to(specsBtnRef.current, {
      borderColor: "rgba(0, 0, 0, 0.4)",
      color: "#050505",
      duration: 1.0,
      ease: "power2.inOut",
    }, 0);

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <section
      ref={containerRef}
      id="acquire"
      className="relative w-full min-h-screen bg-white flex items-center justify-center py-24 px-6 md:px-12 z-10 bg-grid-light text-[#050505]"
    >
      {/* Centered Left-Right Split Wrapper - both sides default visible & aligned */}
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
        
        {/* LEFT SIDE: levitating 3D Brick on Spotlight Pedestal */}
        <div 
          ref={modelRef}
          className="w-full md:w-[48%] h-[35vh] sm:h-[45vh] relative z-10 flex flex-col items-center justify-center"
        >
          {/* Spotlight Cone */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[80%] bg-gradient-to-b from-[#E8601C]/15 via-[#B5451B]/2 to-transparent blur-md pointer-events-none [clip-path:polygon(45%_0%,_55%_0%,_100%_100%,_0%_100%)]"></div>

          {/* Levitating 3D Extruded Three-Hole Brick */}
          <div className="w-56 h-56 sm:w-72 sm:h-72 relative z-10">
            <Brick3D float={true} spotlightIntensity={35} className="w-full h-full" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[70%] h-3 bg-[#B5451B]/15 blur-[8px] rounded-full pointer-events-none animate-pulse -z-10"></div>
          </div>

          {/* Mini Pedestal Base */}
          <div className="w-44 h-10 bg-gradient-to-b from-[#111111] to-[#050505] border-t border-white/10 rounded-t-[4px] shadow-[0_15px_35px_rgba(0,0,0,0.85)] flex items-center justify-center relative -mt-4">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-28 h-2 bg-black/60 blur-[3px] rounded-full pointer-events-none"></div>
            <span className="font-sans font-black text-[8px] tracking-[0.3em] text-white/20 uppercase mt-1">
              MONOLITH CODES
            </span>
          </div>
        </div>

        <div 
          ref={detailsRef}
          className="w-full md:w-[48%] flex flex-col items-start text-left text-[#050505]"
        >
          {/* Brand Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex text-[#B5451B]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-black tracking-wider opacity-60 font-mono">
              5.0 (42 COLLECTOR REVIEWS)
            </span>
          </div>

          {/* Title & Subtext */}
          <h2 className="font-sans font-black text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] mb-4">
            THE IMMORTAL <br /> MONOLITH CLAY BRICK
          </h2>
          
          <p className="opacity-75 text-sm sm:text-base leading-relaxed mb-6 font-medium max-w-md">
            Fired in historical kilns. Engineered to outlast temporary consumer tech and outlive standard empires.
          </p>

          {/* Physical Specs Checklist */}
          <div className="flex flex-col gap-2.5 mb-8 text-[11px] font-black tracking-widest opacity-70 uppercase font-mono w-full max-w-sm">
            <div className="flex justify-between border-b border-black/20 pb-2 opacity-80">
              <span>DIMENSIONS:</span>
              <span className="font-bold">8.0" X 4.0" X 2.25"</span>
            </div>
            <div className="flex justify-between border-b border-black/20 pb-2 opacity-80">
              <span>COMPOSITION:</span>
              <span className="font-bold">100% KILN MONOLITH CLAY</span>
            </div>
            <div className="flex justify-between border-b border-black/20 pb-2 opacity-80">
              <span>WEIGHT:</span>
              <span className="font-bold">4.5 LBS (GENUINE HEFT)</span>
            </div>
          </div>

          {/* Quantity Selector & Price Grid */}
          <div className="flex items-center gap-8 mb-8 w-full">
            {/* Counter Buttons */}
            <div className="flex flex-col items-start gap-1.5">
              <span className="text-[9px] font-black tracking-[0.2em] opacity-50 uppercase">
                QUANTITY
              </span>
              <div className="flex items-center border border-black/20 rounded-[2px] overflow-hidden bg-white">
                <button
                  onClick={handleDecrement}
                  className="p-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-5 font-sans font-black text-sm">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  className="p-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Dynamic Price */}
            <div className="flex flex-col items-start gap-1">
              <span className="text-[9px] font-black tracking-[0.2em] opacity-50 uppercase">
                ALLOCATION PRICE
              </span>
              <span className="font-sans font-black text-3xl sm:text-4xl text-[#B5451B] tracking-tighter">
                ${499 * quantity}
              </span>
            </div>
          </div>

          {/* Purchase CTA buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 w-full max-w-lg">
            <button
              ref={buyBtnRef}
              onClick={() => setIsBought(true)}
              className="w-full sm:w-auto relative px-8 py-4 rounded-none overflow-hidden text-xs font-black tracking-[0.25em] text-white bg-gradient-to-r from-[#B5451B] to-[#E8601C] hover:brightness-110 cursor-pointer transition-all duration-300 shadow-[0_10px_30px_rgba(181,69,27,0.22)] uppercase flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              {isBought ? "ALLOCATION RECORDED" : "ADD TO CART"}
            </button>

            <button
              ref={specsBtnRef}
              onClick={() => {
                const el = document.getElementById("features");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4 border border-black/20 rounded-none text-xs font-black tracking-[0.25em] text-[#050505] hover:bg-black/5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer uppercase"
            >
              <BookOpen className="w-4 h-4" />
              SEE FULL SPECS
            </button>

            <button
              onClick={() => {
                const el = document.getElementById("calculator");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4 bg-[#050505] text-white hover:bg-black/90 border border-black/10 rounded-none text-xs font-black tracking-[0.15em] transition-all duration-300 flex items-center justify-center cursor-pointer uppercase shadow-md"
            >
              CALCULATE REQUIRED BRICKS
            </button>
          </div>

          {isBought && (
            <div className="mt-4 text-xs font-extrabold tracking-wider text-emerald-600 animate-pulse font-mono">
              ✓ ALLOCATION GRANTED. ORDER REGISTERED IN CIVIL RECORDS.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
