"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    rating: 5,
    text: "Changed my perspective on architecture. A absolute masterpiece.",
    author: "COLLECTOR 009",
    location: "LONDON",
  },
  {
    rating: 5,
    text: "Solid. Literally and metaphorically. The heft is therapeutic.",
    author: "FOUNDATION EXPERT",
    location: "BERLIN",
  },
  {
    rating: 5,
    text: "Exceeded expectations. I wasn't sure what I expected, but this is it.",
    author: "MINIMALIST DESIGNER",
    location: "TOKYO",
  },
  {
    rating: 5,
    text: "My therapist says I need to stop talking about it. I need a new therapist.",
    author: "ANONYMOUS ACQUIRER",
    location: "NEW YORK",
  },
  {
    rating: 5,
    text: "The weight of it makes me feel grounded in this temporary digital matrix.",
    author: "PHILOSOPHER",
    location: "PARIS",
  },
];

export default function TestimonialsSection() {
  const containerRef = useRef(null);
  
  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = cardRefs.current;
    if (cards.length === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0,
        pin: true,
        anticipatePin: 1,
        snap: {
          snapTo: [0.06, 0.3, 0.53, 0.76, 1.0],
          duration: { min: 0.25, max: 0.65 },
          delay: 0.05,
          ease: "power2.inOut",
        }
      },
    });

    cards.forEach((card, idx) => {
      // Fade in & center
      tl.fromTo(card,
        { opacity: 0, scale: 0.9, y: 50, visibility: "hidden" },
        { opacity: 1, scale: 1, y: 0, visibility: "visible", duration: 1.0, ease: "power2.out" }
      );
      
      // Hold & Fade out (unless it's the last card)
      if (idx < cards.length - 1) {
        tl.to(card, {
          opacity: 0,
          scale: 0.95,
          y: -50,
          visibility: "hidden",
          duration: 1.0,
          ease: "power2.in",
        }, "+=1.5"); // Scroll hold duration
      }
    });

    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="testimonials"
      className="relative w-full h-[350vh] bg-[#050505] z-10 bg-grid"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center py-20 px-6 md:px-16">
        
        {/* Title */}
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="text-[#E8601C] font-extrabold tracking-[0.35em] text-xs uppercase mb-2">
            ACQUISITION FEEDBACK
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl uppercase text-white tracking-tight leading-none">
            REVERED BY CIVIC ELITES
          </h2>
        </div>

        {/* Testimonial Cards Overlay Stack */}
        <div className="relative w-full max-w-2xl h-[280px] sm:h-[300px] flex items-center justify-center">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="absolute w-full p-8 md:p-10 bg-[#0A0A0A] border border-white/5 rounded-[4px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between"
              style={{ visibility: "hidden" }}
            >
              <div className="flex items-center gap-1 mb-6 justify-center">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#B5451B] text-[#B5451B]"
                  />
                ))}
              </div>

              <blockquote className="font-sans text-white/90 text-base sm:text-lg md:text-xl font-light leading-relaxed italic text-center mb-8 select-text">
                "{review.text}"
              </blockquote>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] tracking-[0.25em] font-extrabold text-white/40">
                <span>{review.author}</span>
                <span className="text-[#E8601C]">{review.location}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
