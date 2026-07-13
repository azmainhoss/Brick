"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function IntroMask() {
  const maskRef = useRef(null);
  const containerRef = useRef(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    // 1. Lock scrolling on mount during intro
    document.body.style.overflow = "hidden";
    if (window.Lenis) {
      window.Lenis.stop();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // 2. Unlock scroll and unmount mask to free resources
        document.body.style.overflow = "";
        if (window.Lenis) {
          window.Lenis.start();
        }
        setActive(false);
      },
    });

    // Slower & Extended majestic pacing:
    // - Holds for 2.2s.
    // - Zooms through the letter "I" over 2.6s.
    tl.to(maskRef.current, {
      scale: 1.04,
      duration: 2.2,
      ease: "power1.inOut",
    })
    .to(maskRef.current, {
      scale: 52, // Scale up massive to zoom open the white boundary
      duration: 2.6,
      ease: "power4.inOut",
    }, "+=0.1")
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    }, "-=0.5");

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full z-[9999] pointer-events-none select-none flex items-center justify-center bg-transparent"
    >
      <div
        ref={maskRef}
        className="w-full h-full origin-center flex items-center justify-center transform-gpu"
      >
        <svg
          className="w-full h-full relative"
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="whiteGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect width="80" height="80" fill="#FFFFFF" />
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(0,0,0,0.035)" strokeWidth="1"/>
            </pattern>
            <mask id="textMask">
              {/* Opaque white background rect (keeps the mask solid white) */}
              <rect width="100%" height="100%" fill="white" />
              {/* Black stencil cutout text (creates transparent hole through white) */}
              <text
                x="50%"
                y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontSize="175"
                fontWeight="900"
                fontFamily="var(--font-inter), sans-serif"
                fill="black"
                letterSpacing="6"
              >
                BRICK
              </text>
            </mask>
          </defs>

          {/* 1. Transparent backing underlay to keep screen transparent inside letters */}
          <rect width="100%" height="100%" fill="transparent" />

          {/* 2. Stark white mask card with grid and transparent text stencil cut out */}
          <rect
            width="100%"
            height="100%"
            fill="url(#whiteGrid)"
            mask="url(#textMask)"
          />
        </svg>
      </div>
    </div>
  );
}
