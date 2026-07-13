"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ZoomSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Elements overlay refs
  const textEarly1Ref = useRef(null);
  const textEarly2Ref = useRef(null);
  
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);
  const card5Ref = useRef(null);

  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);
  const text4Ref = useRef(null);
  const text5Ref = useRef(null);

  const finalQuoteRef = useRef(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const totalFrames = 725;
  const framePaths = Array.from({ length: totalFrames }, (_, i) => {
    const frameNum = String(i).padStart(4, "0");
    return `/sequence/aio${frameNum}.jpg`;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let images = [];
    let loadedCount = 0;

    const drawImageProp = (img) => {
      const w = canvas.width;
      const h = canvas.height;
      const iw = img.width;
      const ih = img.height;
      const r = Math.min(w / iw, h / ih);
      let nw = iw * r;
      let nh = ih * r;
      let cx, cy, cw, ch, ar = 1;

      if (nw < w) ar = w / nw;
      if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;
      nw *= ar;
      nh *= ar;

      cw = iw / (nw / w);
      ch = ih / (nh / h);

      cx = (iw - cw) * 0.5;
      cy = (ih - ch) * 0.5;

      if (cx < 0) cx = 0;
      if (cy < 0) cy = 0;
      if (cw > iw) cw = iw;
      if (ch > ih) ch = ih;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, cx, cy, cw, ch, 0, 0, w, h);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (images[currentFrame.index]) {
        drawImageProp(images[currentFrame.index]);
      }
    };

    window.addEventListener("resize", handleResize);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const currentFrame = { index: 0 };

    const loadImages = async () => {
      const loadPromises = framePaths.map((path, idx) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = path;
          img.onload = () => {
            images[idx] = img;
            loadedCount++;
            setLoadingProgress(Math.floor((loadedCount / totalFrames) * 100));
            resolve();
          };
          img.onerror = () => resolve();
        });
      });

      const firstBatch = loadPromises.slice(0, 80);
      await Promise.all(firstBatch);
      setIsLoaded(true);

      if (images[0]) {
        drawImageProp(images[0]);
      }

      await Promise.all(loadPromises);
    };

    loadImages();

    let tl;
    if (isLoaded) {
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.0,
          pin: true,
          anticipatePin: 1,
          snap: {
            snapTo: [0.0, 0.12, 0.24, 0.39, 0.54, 0.69, 0.84, 0.97, 1.0],
            duration: { min: 0.3, max: 0.7 },
            delay: 0.05,
            ease: "power2.inOut",
          }
        },
      });

      tl.to(currentFrame, {
        index: totalFrames - 1,
        roundProps: "index",
        ease: "none",
        onUpdate: () => {
          const activeImg = images[currentFrame.index];
          if (activeImg) {
            drawImageProp(activeImg);
          }
        },
        duration: 10,
      }, 0);

      // --- SEQUENCE STORY OVERLAYS (0.0 to 10.0 timeline steps) ---

      // Phase 1: Zoom In Intro copy (0.0 to 1.5 scroll)
      tl.fromTo(textEarly1Ref.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        0.1
      ).to(textEarly1Ref.current,
        { opacity: 0, y: -50, duration: 0.6, ease: "power2.in" },
        1.0
      );

      tl.fromTo(textEarly2Ref.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        1.2
      ).to(textEarly2Ref.current,
        { opacity: 0, y: -50, duration: 0.6, ease: "power2.in" },
        2.2
      );

      // Phase 2: Card 1 - Ancient (2.4 to 3.7 scroll)
      tl.fromTo(card1Ref.current,
        { opacity: 0, y: 150, scale: 0.95, rotate: -4 },
        { opacity: 1, y: 0, scale: 1, rotate: -1.5, duration: 1.0, ease: "power2.out" },
        2.4
      )
      .fromTo(text1Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        2.5
      )
      .to([card1Ref.current, text1Ref.current], {
        opacity: 0,
        y: -100,
        duration: 0.8,
        ease: "power2.in",
      }, 3.7);

      // Phase 3: Card 2 - Roman (3.9 to 5.2 scroll)
      tl.fromTo(card2Ref.current,
        { opacity: 0, x: "-120%", rotate: -10 },
        { opacity: 1, x: "0%", rotate: 1.8, duration: 1.0, ease: "power2.out" },
        3.9
      )
      .fromTo(text2Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        4.0
      )
      .to([card2Ref.current, text2Ref.current], {
        opacity: 0,
        x: "100%",
        rotate: 6,
        duration: 0.8,
        ease: "power2.inOut",
      }, 5.2);

      // Phase 4: Card 3 - Medieval (5.4 to 6.7 scroll)
      tl.fromTo(card3Ref.current,
        { opacity: 0, y: "-120%", rotate: 8 },
        { opacity: 1, y: "0%", rotate: -1.2, duration: 1.0, ease: "bounce.out" },
        5.4
      )
      .fromTo(text3Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        5.5
      )
      .to([card3Ref.current, text3Ref.current], {
        opacity: 0,
        y: "120%",
        rotate: -5,
        duration: 0.8,
        ease: "power2.in",
      }, 6.7);

      // Phase 5: Card 4 - Industrial (6.9 to 8.2 scroll)
      tl.fromTo(card4Ref.current,
        { opacity: 0, x: "120%", rotate: -8 },
        { opacity: 1, x: "0%", rotate: 2.2, duration: 1.0, ease: "power3.out" },
        6.9
      )
      .fromTo(text4Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        7.0
      )
      .to([card4Ref.current, text4Ref.current], {
        opacity: 0,
        x: "-100%",
        rotate: -3,
        duration: 0.8,
        ease: "power2.in",
      }, 8.2);

      // Phase 6: Card 5 - Modern (8.4 to 9.5 scroll)
      tl.fromTo(card5Ref.current,
        { opacity: 0, scale: 1.15, rotate: 0 },
        { opacity: 1, scale: 1, rotate: -1.0, duration: 1.0, ease: "power2.out" },
        8.4
      )
      .fromTo(text5Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        8.5
      )
      .to([card5Ref.current, text5Ref.current], {
        opacity: 0,
        scale: 0.85,
        duration: 0.8,
        ease: "power2.inOut",
      }, 9.5);

      // Phase 7: Final holding quote overlay (9.6 to 10.0 scroll)
      tl.fromTo(finalQuoteRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
        9.6
      );
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (tl && tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
    };
  }, [isLoaded]);

  return (
    <div
      ref={containerRef}
      id="zoom"
      className="relative w-full h-[800vh] bg-[#050505] z-10 bg-grid"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-[#050505] pointer-events-none z-10" />

        {!isLoaded && (
          <div className="absolute inset-0 bg-[#050505] flex flex-col justify-center items-center gap-4 z-40">
            <div className="font-sans font-extrabold tracking-[0.3em] text-white text-sm">
              PREPARING ANCIENT RAW MATERIAL
            </div>
            <div className="w-48 h-[1.5px] bg-white/10 relative overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B5451B] to-[#E8601C] transition-all duration-300"
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>
            <div className="text-[10px] tracking-widest text-white/40">
              {loadingProgress}% ALIGNED
            </div>
          </div>
        )}

        {/* ---------------- OVERLAID ELEMENTS CONTAINER: LEFT-RIGHT FOR DESKTOP, TOP-BOTTOM FOR MOBILE ---------------- */}
        <div className="relative z-20 w-full max-w-7xl mx-auto h-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8 px-6 md:px-16 py-28 md:py-0 pointer-events-none">
          
          {/* LEFT COLUMN: Narrative Text (Centered vertically, aligned left on desktop to clear navbar) */}
          <div className="w-full md:w-[45%] h-24 md:h-64 relative flex items-center justify-center md:justify-start text-center md:text-left">
            
            {/* Early Zoom Texts */}
            <div ref={textEarly1Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              Clay. Fire. <br /> Pressure. Time.
            </div>
            
            <div ref={textEarly2Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              Four ingredients. <br /> One immortal.
            </div>

            {/* Story Era Texts */}
            <div ref={text1Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              Before steel.
            </div>
            
            <div ref={text2Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              Before glass.
            </div>
            
            <div ref={text3Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              There was brick.
            </div>
            
            <div ref={text4Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              Empires trusted it.
            </div>
            
            <div ref={text5Ref} className="absolute font-sans font-black text-3xl sm:text-5xl md:text-6xl uppercase text-white leading-tight opacity-0">
              The world still does.
            </div>
          </div>

          {/* RIGHT COLUMN: FIFA-Style Poster Cards Centered on the right */}
          <div className="w-full max-w-[320px] h-[440px] sm:max-w-[360px] sm:h-[480px] md:w-[50%] relative flex items-center justify-center pointer-events-auto">
            
            {/* CARD 1: Ancient */}
            <div
              ref={card1Ref}
              className="pixelate-hover-effect absolute w-full h-full bg-[#2C4A1E] text-[#D4F0A0] rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-8 overflow-hidden select-none opacity-0"
              style={{ transform: "rotate(-1.5deg)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26rem] font-black font-sans leading-none text-[#223917]/70 select-none pointer-events-none -z-10">
                1
              </div>
              <div className="flex-1 flex items-center justify-center mt-6">
                <svg className="w-36 h-36 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 15c-3 0-6 2-7 5h14c-1-3-4-5-7-5zm18 12c-5 0-9 1-18 1s-13-1-18-1c-2 0-4 1-5 3v6c0 14 6 22 10 32l3 7c2 5 5 8 10 8h10c5 0 8-3 10-8l3-7c4-10 10-18 10-32v-6c-1-2-3-3-5-3z" fill="#D4F0A0" />
                  <ellipse cx="50" cy="23" rx="10" ry="3" fill="#2C4A1E" opacity="0.6" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-start mt-auto">
                <span className="text-[10px] font-black tracking-widest bg-[#D4F0A0] text-[#2C4A1E] px-2 py-0.5 rounded-[1px] mb-2">
                  3000 BC
                </span>
                <h3 className="font-sans font-black text-4xl tracking-tighter leading-none mb-1">
                  ANCIENT
                </h3>
                <p className="text-[#D4F0A0]/70 text-xs font-medium tracking-wide">
                  Clay. Fire. The first shelter.
                </p>
              </div>
            </div>

            {/* CARD 2: Roman */}
            <div
              ref={card2Ref}
              className="pixelate-hover-effect absolute w-full h-full bg-[#4A2C1C] text-[#F5C89A] rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-8 overflow-hidden select-none opacity-0"
              style={{ transform: "rotate(1.8deg)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26rem] font-black font-sans leading-none text-[#3A2216]/75 select-none pointer-events-none -z-10">
                2
              </div>
              <div className="flex-1 flex items-center justify-center mt-6">
                <svg className="w-40 h-40 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" viewBox="0 0 120 120" fill="currentColor">
                  <path d="M20 100v-30h10v30H20zm70 0v-30h10v30H90zm-60-35c0-16.5 13.5-30 30-30s30 13.5 30 30h-10c0-11-9-20-20-20s-20 9-20 20H30zm-15-5v-10h90v10H15zm5-18v-5h80v5H20z" fill="#F5C89A" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-start mt-auto">
                <span className="text-[10px] font-black tracking-widest bg-[#F5C89A] text-[#4A2C1C] px-2 py-0.5 rounded-[1px] mb-2">
                  100 AD
                </span>
                <h3 className="font-sans font-black text-4xl tracking-tighter leading-none mb-1">
                  ROMAN
                </h3>
                <p className="text-[#F5C89A]/70 text-xs font-medium tracking-wide">
                  Arches. Aqueducts. Empire.
                </p>
              </div>
            </div>

            {/* CARD 3: Medieval */}
            <div
              ref={card3Ref}
              className="pixelate-hover-effect absolute w-full h-full bg-[#1C2C4A] text-[#A8CCF5] rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-8 overflow-hidden select-none opacity-0"
              style={{ transform: "rotate(-1.2deg)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26rem] font-black font-sans leading-none text-[#152138]/75 select-none pointer-events-none -z-10">
                3
              </div>
              <div className="flex-1 flex items-center justify-center mt-6">
                <svg className="w-36 h-36 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M30 90h40V45l5-5V20H65v6H55v-6H45v6H35v-6H25v20l5 5v45zm15-55h10v12H45V35zm-5 25h20v6H40v-6z" fill="#A8CCF5" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-start mt-auto">
                <span className="text-[10px] font-black tracking-widest bg-[#A8CCF5] text-[#1C2C4A] px-2 py-0.5 rounded-[1px] mb-2">
                  1200 AD
                </span>
                <h3 className="font-sans font-black text-4xl tracking-tighter leading-none mb-1">
                  MEDIEVAL
                </h3>
                <p className="text-[#A8CCF5]/70 text-xs font-medium tracking-wide">
                  Towers. Castles. Permanence.
                </p>
              </div>
            </div>

            {/* CARD 4: Industrial */}
            <div
              ref={card4Ref}
              className="pixelate-hover-effect absolute w-full h-full bg-[#3A1E3A] text-[#EAB8EA] rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-8 overflow-hidden select-none opacity-0"
              style={{ transform: "rotate(2.2deg)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26rem] font-black font-sans leading-none text-[#291529]/75 select-none pointer-events-none -z-10">
                4
              </div>
              <div className="flex-1 flex items-center justify-center mt-6">
                <svg className="w-36 h-36 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M35 90h30V40l-4-25H39l-4 25v50zm8-70h14v4H43v-4zM20 90h15v-8H20v8zm65 0H70v-8h15v8z" fill="#EAB8EA" />
                  <path d="M48 5c-3-2-6-3-9-2 3 3 1 7 4 9 4 2 8 0 7-3s-2-4-2-4z" fill="#EAB8EA" opacity="0.4" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-start mt-auto">
                <span className="text-[10px] font-black tracking-widest bg-[#EAB8EA] text-[#3A1E3A] px-2 py-0.5 rounded-[1px] mb-2">
                  1800s
                </span>
                <h3 className="font-sans font-black text-4xl tracking-tighter leading-none mb-1">
                  INDUSTRIAL
                </h3>
                <p className="text-[#EAB8EA]/70 text-xs font-medium tracking-wide">
                  Mills. Railways. Revolution.
                </p>
              </div>
            </div>

            {/* CARD 5: Modern */}
            <div
              ref={card5Ref}
              className="pixelate-hover-effect absolute w-full h-full bg-[#1A1A2E] text-[#B8B8F5] rounded-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-8 overflow-hidden select-none opacity-0"
              style={{ transform: "rotate(-1deg)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26rem] font-black font-sans leading-none text-[#121221]/75 select-none pointer-events-none -z-10">
                5
              </div>
              <div className="flex-1 flex items-center justify-center mt-6">
                <svg className="w-44 h-44 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" viewBox="0 0 120 120" fill="currentColor">
                  <path d="M15 100h90v-20H95V55H80V35H65v30H55V45H40v25H25v30H15v-10z" fill="#B8B8F5" />
                  <rect x="30" y="75" width="4" height="6" fill="#1A1A2E" />
                  <rect x="45" y="55" width="4" height="6" fill="#1A1A2E" />
                  <rect x="45" y="65" width="4" height="6" fill="#1A1A2E" />
                  <rect x="70" y="45" width="4" height="6" fill="#1A1A2E" />
                  <rect x="85" y="65" width="4" height="6" fill="#1A1A2E" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-start mt-auto">
                <span className="text-[10px] font-black tracking-widest bg-[#B8B8F5] text-[#1A1A2E] px-2 py-0.5 rounded-[1px] mb-2">
                  NOW
                </span>
                <h3 className="font-sans font-black text-4xl tracking-tighter leading-none mb-1">
                  MODERN
                </h3>
                <p className="text-[#B8B8F5]/70 text-xs font-medium tracking-wide">
                  Skylines. Cities. The world still does.
                </p>
              </div>
            </div>
            
          </div>
        </div>

        {/* Final hold quote overlay inside the sequence */}
        <div
          ref={finalQuoteRef}
          className="absolute inset-0 flex items-center justify-center bg-[#050505]/95 text-center px-6 pointer-events-none select-none z-30 opacity-0"
        >
          <div className="max-w-4xl">
            <blockquote className="font-sans font-black text-3xl sm:text-5xl md:text-7xl uppercase text-white tracking-tight leading-[0.95] mb-4">
              EMPIRES TRUSTED IT. <br /> THE WORLD BELIEVES IN US.
            </blockquote>
            <p className="text-[#E8601C] tracking-[0.35em] uppercase text-xs sm:text-sm font-bold">
              We build your dream. Brick by brick.
            </p>
          </div>
        </div>
        
      </div>
    </div>
  );
}
