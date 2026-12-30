import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PixelationOverlay from "@/components/PixelationOverlay";
import SmoothScroll from "@/components/SmoothScroll";
import IntroMask from "@/components/IntroMask";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "THE BRICK | The Civilization Foundation",
  description: "An immortal masterpiece of clay, fire, and pressure. Fired to outlast trends, tech, and temporary empires. Own the foundation of civilization for $499.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#050505] text-[rgba(255,255,255,0.95)] font-sans selection:bg-[#B5451B]/30 selection:text-white bg-grid">
        <IntroMask />
        <SmoothScroll>
          <PixelationOverlay />
          <Navbar />
          {children}
        </SmoothScroll>

        {/* Global SVG Pixelation & Distortion Filters */}
        <svg width="0" height="0" className="absolute pointer-events-none -z-[9999]" aria-hidden="true">
          <defs>
            {/* Low distortion pixelate */}
            <filter id="pixelate-low" x="-10%" y="-10%" width="120%" height="120%">
              <feFlood x="0" y="0" height="16" width="16" result="flood" />
              <feComposite width="16" height="16" in="flood" result="composite" />
              <feTile in="composite" result="tiled" />
              <feComposite in="SourceGraphic" in2="tiled" operator="in" result="pixelated" />
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" result="noise" />
              <feDisplacementMap in="pixelated" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* Medium distortion pixelate */}
            <filter id="pixelate-med" x="-20%" y="-20%" width="140%" height="140%">
              <feFlood x="0" y="0" height="32" width="32" result="flood" />
              <feComposite width="32" height="32" in="flood" result="composite" />
              <feTile in="composite" result="tiled" />
              <feComposite in="SourceGraphic" in2="tiled" operator="in" result="pixelated" />
              <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="1" result="noise" />
              <feDisplacementMap in="pixelated" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* High distortion pixelate */}
            <filter id="pixelate-high" x="-30%" y="-30%" width="160%" height="160%">
              <feFlood x="0" y="0" height="64" width="64" result="flood" />
              <feComposite width="64" height="64" in="flood" result="composite" />
              <feTile in="composite" result="tiled" />
              <feComposite in="SourceGraphic" in2="tiled" operator="in" result="pixelated" />
              <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="1" result="noise" />
              <feDisplacementMap in="pixelated" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* Extreme distortion pixelate */}
            <filter id="pixelate-extreme" x="-40%" y="-40%" width="180%" height="180%">
              <feFlood x="0" y="0" height="110" width="110" result="flood" />
              <feComposite width="110" height="110" in="flood" result="composite" />
              <feTile in="composite" result="tiled" />
              <feComposite in="SourceGraphic" in2="tiled" operator="in" result="pixelated" />
              <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="1" result="noise" />
              <feDisplacementMap in="pixelated" in2="noise" scale="80" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <Script src="/track.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
