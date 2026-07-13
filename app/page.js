import Hero from "@/components/Hero";
import ZoomSection from "@/components/ZoomSection";
import GameSection from "@/components/GameSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import CalculatorSection from "@/components/CalculatorSection";
import EndSection from "@/components/EndSection";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-[#050505] overflow-hidden">
      {/* 1. HERO (0–15% scroll) */}
      <Hero />

      {/* 2. IMMERSIVE ZOOM + ERA STORIES (15–50% scroll) */}
      <ZoomSection />

      {/* 3. GAME - BLOCK ARCHITECT (50–60% scroll - White Mode) */}
      <GameSection />

      {/* 4. LUXURY FEATURES (60–72% scroll) */}
      <FeaturesSection />

      {/* 5. TESTIMONIALS (72–82% scroll - One card at a time focus) */}
      <TestimonialsSection />

      {/* 6. FINAL REVEAL & CTA (82–90% scroll - Bright White Contrast) */}
      <CtaSection />

      {/* 7. BRICK QUANTITY CALCULATOR (90–99% scroll) */}
      <CalculatorSection />

      {/* 8. END SILHOUETTE SCREEN & MAPS (99–100% scroll) */}
      <EndSection />
    </main>
  );
}
