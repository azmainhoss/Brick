"use client";

import { useState } from "react";
import { MoveUpRight, Star, Mail, Phone, MapPin } from "lucide-react";

export default function EndSection() {
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [shakeError, setShakeError] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleChoice = (choice) => {
    if (completed) return;

    if (choice === "brick") {
      setSelectedPiece("brick");
      setTimeout(() => {
        setCompleted(true);
      }, 600); // Snap animation duration
    } else {
      setSelectedPiece(choice);
      setShakeError(true);
      setTimeout(() => {
        setShakeError(false);
        setSelectedPiece(null);
      }, 600);
    }
  };

  const resetPuzzle = () => {
    setSelectedPiece(null);
    setCompleted(false);
    setShakeError(false);
  };

  return (
    <section
      id="end-screen"
      className="relative w-full min-h-screen bg-[#050505] flex flex-col justify-between items-center py-20 px-6 z-10 overflow-hidden bg-grid"
    >
      {/* Spacer */}
      <div />

      {/* Main Interactive Monolith Footer Section */}
      <div className="max-w-2xl w-full flex flex-col items-center text-center relative z-20">
        
        <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-wider text-white/50 leading-tight mb-8">
          THE FUTURE WILL BE BUILT BY SOMEONE. <br />
          <span className="text-white">MIGHT AS WELL BE YOU.</span>
        </h2>

        {!completed ? (
          /* ACTIVE STATE: The interactive connection block puzzle */
          <div className="flex flex-col items-center w-full">
            
            {/* Puzzle Housing Silhouette */}
            <div className="relative w-48 h-48 border border-white/10 rounded-[4px] bg-[#0A0A0A] flex flex-col items-center justify-center p-6 mb-12 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
              
              {/* Blueprint Grid Lines */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

              {/* Triangled Roof Silhouette */}
              <div className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[45px] border-b-white/5 transition-colors duration-500 mb-1" style={{ borderBottomStyle: "solid" }} />

              {/* Square House Base Wall Outline */}
              <div className="w-[100px] h-[70px] border-2 border-dashed border-white/10 relative flex items-center justify-center">
                
                {/* Left and Right Wall blocks */}
                <div className="absolute left-1 top-1 bottom-1 w-6 bg-white/5" />
                <div className="absolute right-1 top-1 bottom-1 w-6 bg-white/5" />

                {/* Centered Missing Piece Target Frame */}
                <div className={`w-10 h-6 border-2 border-dotted relative transition-all duration-300 ${
                  selectedPiece === "brick"
                    ? "border-white/40 animate-pulse"
                    : "border-white/20 bg-transparent"
                }`}>
                  {/* Slid-in Brick Element */}
                  {selectedPiece === "brick" && (
                    <div className="absolute inset-0 bg-[#B5451B] transition-transform duration-500 ease-out border border-white/30"
                      style={{
                        transform: "translateY(150px) scale(0.85)",
                        opacity: 1
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Choice Blocks Panel */}
            <div className="w-full flex flex-col items-center gap-4">
              <span className="text-[10px] font-black tracking-[0.25em] text-white/30 uppercase mb-2">
                SELECT THE FOUNDATION PIECE
              </span>
              
              <div className="flex justify-center gap-6 w-full">
                
                {/* Option A: Circle */}
                <button
                  onClick={() => handleChoice("circle")}
                  className={`w-16 h-16 rounded-[4px] border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                    selectedPiece === "circle" && shakeError
                      ? "border-red-500/50 bg-red-950/10 animate-[shake_0.5s_ease]"
                      : "border-white/5 bg-[#0A0A0A] hover:border-white/20"
                  } cursor-pointer`}
                >
                  <div className="w-6 h-6 rounded-full border-2 border-white/20" />
                  <span className="text-[8px] font-extrabold text-white/30 tracking-wider">CYLINDER</span>
                </button>

                {/* Option B: Triangle */}
                <button
                  onClick={() => handleChoice("triangle")}
                  className={`w-16 h-16 rounded-[4px] border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                    selectedPiece === "triangle" && shakeError
                      ? "border-red-500/50 bg-red-950/10 animate-[shake_0.5s_ease]"
                      : "border-white/5 bg-[#0A0A0A] hover:border-white/20"
                  } cursor-pointer`}
                >
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[18px] border-b-white/20" />
                  <span className="text-[8px] font-extrabold text-white/30 tracking-wider">SHINGLE</span>
                </button>

                {/* Option C: Clay Brick (Correct) */}
                <button
                  onClick={() => handleChoice("brick")}
                  className="w-16 h-16 rounded-[4px] border border-white/5 bg-[#0A0A0A] hover:border-[#B5451B]/40 flex flex-col items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-8 h-4 bg-[#B5451B] border border-white/20" />
                  <span className="text-[8px] font-extrabold text-[#E8601C] tracking-wider">CLAY BRICK</span>
                </button>

              </div>

              {/* Interactive Feedback Label */}
              <div className="h-6 mt-4">
                {selectedPiece && selectedPiece !== "brick" && (
                  <span className="text-xs font-semibold text-red-500/80 tracking-wider font-mono">
                    ✗ Temporary materials decay. Choose the foundation.
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* COMPLETED STATE: Stylized Google Maps Placeholder + Mock Contact Details */
          <div className="w-full max-w-lg flex flex-col items-center gap-8 animate-[fadeIn_0.6s_ease-out]">
            
            {/* LIVE GOOGLE MAP EMBED (Styled grayscale satellite mode) */}
            <div className="w-full h-56 bg-[#0D0D0D] border border-[#E8601C]/35 rounded-[4px] relative overflow-hidden shadow-[0_20px_50px_rgba(232,96,28,0.18)]">
              <iframe
                title="Google Maps Satellite"
                src="https://maps.google.com/maps?q=31.25,-98.5&t=k&z=14&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 filter grayscale opacity-70 contrast-125 hover:opacity-90 transition-opacity duration-300"
                allowFullScreen=""
                loading="lazy"
              />

              {/* Floating address details drawer card overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#050505]/95 backdrop-blur-md border border-white/10 p-3 rounded-[2px] flex items-center justify-between text-left pointer-events-none select-none z-10">
                <div>
                  <h4 className="text-[10px] font-black tracking-wider text-white uppercase flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#E8601C]" />
                    THE MONOLITH KILNS
                  </h4>
                  <p className="text-[8px] text-white/50 font-bold uppercase tracking-wider mt-0.5">
                    Fired Valley Road, TX 78001
                  </p>
                </div>
                <div className="text-[8px] font-black tracking-widest text-[#E8601C] border border-[#E8601C]/30 px-2.5 py-1 rounded-[1px] bg-[#E8601C]/5">
                  MAP HQ
                </div>
              </div>
            </div>

            {/* MOCK CONTACT CHANNELS REVEAL */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 text-left border-t border-white/10 pt-6">
              
              {/* Channel 1: Physical Address */}
              <div className="flex flex-col gap-1 border-b sm:border-b-0 sm:border-r border-white/5 pb-4 sm:pb-0 sm:pr-4">
                <span className="text-[8px] font-black tracking-[0.25em] text-[#E8601C] uppercase">
                  ADDRESS REGISTRY
                </span>
                <p className="font-sans text-xs text-white/80 font-bold leading-relaxed">
                  100 Monolith Road<br />
                  Fired Valley, TX 78001
                </p>
              </div>

              {/* Channel 2: Email */}
              <div className="flex flex-col gap-1 border-b sm:border-b-0 sm:border-r border-white/5 pb-4 sm:pb-0 sm:pr-4">
                <span className="text-[8px] font-black tracking-[0.25em] text-[#E8601C] uppercase flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  EMAIL US
                </span>
                <a href="mailto:decree@monolithbrick.com" className="font-sans text-xs text-white/80 hover:text-white font-bold transition-colors">
                  decree@monolithbrick.com
                </a>
                <span className="text-[7px] text-white/40 tracking-wider font-mono mt-0.5">
                  REPLY WITHIN 1 CIVIL CYCLE
                </span>
              </div>

              {/* Channel 3: Telephone */}
              <div className="flex flex-col gap-1 pb-4 sm:pb-0">
                <span className="text-[8px] font-black tracking-[0.25em] text-[#E8601C] uppercase flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  PHONE REGISTRY
                </span>
                <a href="tel:+18005552529" className="font-sans text-xs text-white/80 hover:text-white font-bold transition-colors">
                  +1 (800) 555-CLAY
                </a>
                <span className="text-[7px] text-white/40 tracking-wider font-mono mt-0.5">
                  TOLL-FREE ALLOCATIONS
                </span>
              </div>

            </div>

            {/* Re-play reset trigger */}
            <button
              onClick={resetPuzzle}
              className="text-[9px] font-black tracking-[0.25em] text-white/30 hover:text-white transition-colors duration-300 underline underline-offset-4 uppercase mt-2 cursor-pointer"
            >
              Reset Connection Puzzle
            </button>
          </div>
        )}

      </div>

      {/* Footer copyright */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-extrabold tracking-[0.2em] text-white/30 pt-10 border-t border-white/5 mt-12">
        <span>© 2026 THE BRICK. OWN THE FOUNDATION OF HUMAN HISTORY.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">DECREE</a>
          <a href="#" className="hover:text-white transition-colors">ALLOCATIONS</a>
          <a href="#" className="hover:text-white transition-colors">IMMORTALITY SPEC</a>
        </div>
      </div>

      {/* Styles for shake error and fade-in transitions */}
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
