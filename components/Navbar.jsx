"use client";

import { useEffect, useState } from "react";
import { MoveUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-6 left-6 right-6 md:top-8 md:left-8 md:right-8 z-50 flex justify-center pointer-events-none">
      <nav
        className={`w-full max-w-7xl flex items-center justify-between rounded-none py-4 px-6 md:px-12 pointer-events-auto transition-all duration-500 ease-out ${
          scrolled
            ? "bg-[#050505]/65 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
            : "bg-[#050505]/30 backdrop-blur-md border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        }`}
      >
        {/* Left: Wordmark */}
        <div 
          onClick={() => scrollToSection("hero")}
          className="cursor-pointer font-sans font-extrabold tracking-[0.25em] text-white text-sm md:text-lg flex items-center gap-2 md:gap-3 group"
        >
          <span className="w-5 h-2.5 bg-gradient-to-r from-[#B5451B] to-[#E8601C] rounded-[1px] transition-transform duration-300 group-hover:scale-y-125"></span>
          <span>THE BRICK</span>
        </div>

        {/* Center: Minimalist links */}
        <div className="hidden lg:flex items-center gap-10 text-xs md:text-sm tracking-wider font-semibold text-white/60">
          <button
            onClick={() => scrollToSection("zoom")}
            className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
          >
            Story
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E8601C] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button
            onClick={() => scrollToSection("game")}
            className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
          >
            The Game
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E8601C] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
          >
            Features
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E8601C] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button
            onClick={() => scrollToSection("lifespan")}
            className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
          >
            Specs
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E8601C] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button
            onClick={() => scrollToSection("calculator")}
            className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
          >
            Calculator
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E8601C] transition-all duration-300 group-hover:w-full"></span>
          </button>
        </div>

        {/* Right: CTA */}
        <div>
          <button
            onClick={() => scrollToSection("acquire")}
            className="relative px-5 py-2.5 rounded-none overflow-hidden group text-xs md:text-sm font-extrabold tracking-wider text-white transition-all duration-300 bg-transparent cursor-pointer"
          >
            <span className="absolute inset-0 border border-transparent rounded-none bg-gradient-to-r from-[#B5451B] to-[#E8601C] [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:xor] [mask-composite:exclude]"></span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#B5451B] to-[#E8601C] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm rounded-none -z-10"></span>
            <span className="absolute inset-0 bg-[#050505]/85 rounded-none -z-20"></span>
            
            <span className="relative z-10 flex items-center gap-1.5 font-bold uppercase tracking-[0.1em]">
              Acquire The Brick
              <MoveUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
