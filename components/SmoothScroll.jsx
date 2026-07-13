"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis with smooth wheel configurations
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.2,
      infinite: false,
    });

    lenisRef.current = lenis;
    window.Lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    // Sync Lenis RAF with GSAP ticker
    const updateGsapTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateGsapTicker);
    gsap.ticker.lagSmoothing(0);

    // ---------------- SECTION SNAP ENGINE INTERCEPTOR ----------------
    let isSnapping = false;

    const handleWheel = (e) => {
      if (!lenisRef.current) return;

      if (isSnapping) {
        e.preventDefault();
        return;
      }

      const currentScroll = window.scrollY;
      const windowHeight = window.innerHeight;
      const direction = e.deltaY > 0 ? 1 : -1;

      const selectors = [
        "#hero",
        "#zoom",
        "#game",
        "#features",
        "#testimonials",
        "#acquire",
        "#calculator",
        "#end-screen",
      ];
      
      const sectionElements = selectors
        .map((s) => document.querySelector(s))
        .filter(Boolean);

      const targets = sectionElements.map((el) => {
        const rect = el.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        return {
          id: el.id,
          top: absoluteTop,
          bottom: absoluteTop + el.offsetHeight,
          height: el.offsetHeight,
        };
      });

      // Match which target container the viewport currently sits inside
      const currentTargetIndex = targets.findIndex(
        (t) => currentScroll >= t.top - 80 && currentScroll < t.bottom - 80
      );

      if (currentTargetIndex === -1) return;

      const currentTarget = targets[currentTargetIndex];

      // Hybrid handling for scrollytelling sections (longer than viewport + 150px)
      if (currentTarget.height > windowHeight + 150) {
        const isNearBottom = currentScroll >= currentTarget.bottom - windowHeight - 60;
        const isNearTop = currentScroll <= currentTarget.top + 60;

        // If scrolling inside the scrolly scrub area, do not intercept
        if (direction === 1 && !isNearBottom) return;
        if (direction === -1 && !isNearTop) return;
      }

      // Perform snap slide transition to next section
      const nextIndex = currentTargetIndex + direction;
      if (nextIndex >= 0 && nextIndex < targets.length) {
        e.preventDefault();
        isSnapping = true;

        const targetScroll = targets[nextIndex].top;

        lenisRef.current.scrollTo(targetScroll, {
          duration: 1.6,
          easing: (t) => 1 - Math.pow(1 - t, 4), // Smooth Quartic Ease Out
          onComplete: () => {
            isSnapping = false;
          },
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      lenis.destroy();
      gsap.ticker.remove(updateGsapTicker);
      delete window.Lenis;
    };
  }, []);

  return <>{children}</>;
}
