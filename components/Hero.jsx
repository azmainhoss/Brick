"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowDown } from "lucide-react";
import Brick3D from "@/components/Brick3D";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      setMousePos((prev) => ({
        ...prev,
        targetX: x,
        targetY: y,
      }));
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Easing loop for smooth parallax translation
    let animationFrameId;
    const updateParallax = () => {
      setMousePos((prev) => {
        const nextX = prev.x + (prev.targetX - prev.x) * 0.08;
        const nextY = prev.y + (prev.targetY - prev.y) * 0.08;
        return {
          ...prev,
          x: nextX,
          y: nextY,
        };
      });
      animationFrameId = requestAnimationFrame(updateParallax);
    };

    updateParallax();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleBegin = () => {
    const el = document.getElementById("zoom");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen bg-[#050505] flex flex-col justify-between overflow-hidden z-10 select-none"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] rounded-full bg-gradient-to-r from-[#B5451B]/15 to-[#E8601C]/5 blur-[80px] pointer-events-none -z-10 animate-pulse duration-5000"></div>

      {/* Centered Hero Content */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 md:px-16 relative">
        {/* Fullscreen 3D Fired Monolith Brick (Allows translation without clipping boundaries) */}
        <div className="absolute inset-0 w-full h-full z-10">
          <Brick3D float={true} spotlightIntensity={45} className="w-full h-full" />
        </div>
        
        {/* Subtle simulated ambient shadow underneath the 3D canvas viewport */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[60%] h-4 bg-[#B5451B]/15 blur-[12px] rounded-full pointer-events-none animate-pulse -z-10"></div>
      </div>

      {/* Cinematic Left/Right Title & Subtext Layout (Center remains completely clear for the brick) */}
      <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-32 md:py-0 pointer-events-none z-20">
        
        {/* Left Side: Headline */}
        <div className="w-full md:w-[35%] flex flex-col items-center md:items-start text-center md:text-left pointer-events-auto">
          <h1 className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[0.85] uppercase select-text">
            THIS IS <br /> NOT A <br /> BRICK.
          </h1>
        </div>

        {/* Right Side: Subtle white description text */}
        <div className="w-full md:w-[35%] flex flex-col items-center md:items-end text-center md:text-right pointer-events-auto mt-6 md:mt-0">
          <p className="font-sans text-white text-xs md:text-sm font-semibold tracking-widest uppercase leading-relaxed max-w-xs">
            This is the foundation of human civilization
          </p>
        </div>
      </div>

      {/* Footer: Begin CTA */}
      <div className="pb-16 flex justify-center items-center z-30">
        <button
          onClick={handleBegin}
          className="group flex flex-col items-center gap-3 text-xs md:text-sm font-semibold tracking-[0.2em] text-white/80 hover:text-white transition-colors duration-300 bg-transparent border-0 cursor-pointer"
        >
          <span>BEGIN EXPERIENCE</span>
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#E8601C] group-hover:bg-[#E8601C]/10 transition-all duration-300">
            <ArrowDown className="w-4 h-4 text-white group-hover:translate-y-0.5 transition-transform duration-300" />
          </div>
        </button>
      </div>

      {/* Float keyframes style definition */}
      <style jsx global>{`
        @keyframes float-sway {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(1deg);
          }
        }
      `}</style>
    </section>
  );
}
