"use client";

import { useState } from "react";
import { Plus, Minus, Construction } from "lucide-react";

export default function CalculatorSection() {
  const [wallLength, setWallLength] = useState(30); // feet
  const [wallHeight, setWallHeight] = useState(10); // feet
  const [wallThickness, setWallThickness] = useState("single"); // "single" or "double"

  const thicknessFactor = wallThickness === "double" ? 2 : 1;
  const rawBricksNeeded = wallLength * wallHeight * 7 * thicknessFactor;
  const bricksNeeded = Math.ceil(rawBricksNeeded * 1.1); // 10% wastage multiplier
  const mortarEstimate = Math.ceil(bricksNeeded / 30); // 30 bricks per bag
  const costEstimate = bricksNeeded * 4.99;

  const renderVisualWall = () => {
    const rows = Math.min(8, Math.max(3, Math.floor(wallHeight / 3)));
    const cols = Math.min(24, Math.max(8, Math.floor(wallLength / 2)));
    
    return (
      <div className="flex flex-col gap-1 w-full bg-[#050505]/5 border border-black/5 p-4 rounded-[4px] items-center justify-center overflow-hidden h-40 relative">
        <div className="absolute top-2 left-3 text-[8px] font-black text-black/30 tracking-widest uppercase">
          LIVE WALL MODEL
        </div>
        <div className="flex flex-col gap-0.5 w-full max-w-xl mt-3">
          {Array.from({ length: rows }).map((_, rIdx) => {
            const isOdd = rIdx % 2 !== 0;
            return (
              <div 
                key={rIdx} 
                className={`flex gap-0.5 justify-center ${isOdd ? "-translate-x-2" : ""}`}
              >
                {Array.from({ length: cols + (isOdd ? 1 : 0) }).map((_, cIdx) => (
                  <div
                    key={cIdx}
                    className="h-2.5 bg-[#B5451B] border-[0.5px] border-[#8C2F0E] rounded-[0.5px] shadow-sm transition-all duration-300"
                    style={{
                      width: cIdx === 0 && isOdd ? "12px" : "24px",
                      opacity: wallThickness === "double" ? 0.95 : 0.7,
                    }}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="calculator"
      className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center py-24 px-6 md:px-16 lg:px-24 z-10 overflow-hidden bg-grid-light border-t border-black/5"
    >
      <div className="max-w-5xl w-full flex flex-col gap-12">
        {/* Top Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[#B5451B] font-extrabold tracking-[0.35em] text-xs uppercase mb-2">
            ESTIMATION TOOL
          </span>
          <h2 className="font-sans font-black text-4xl sm:text-5xl uppercase text-[#050505] tracking-tight leading-none mb-4">
            BRICK QUANTITY CALCULATOR
          </h2>
          <p className="font-sans text-black/60 text-sm md:text-base leading-relaxed max-w-xl">
            Estimate the material resources and allocation cost for your structural monolith walls instantly.
          </p>
        </div>

        {/* Full-width Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-stretch">
          
          {/* Left Column: Wall Configuration */}
          <div className="flex flex-col justify-between bg-white border border-black/10 rounded-[6px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div>
              <div className="w-full text-left mb-6 border-b border-black/5 pb-2">
                <span className="text-[10px] font-black tracking-[0.25em] text-[#B5451B] uppercase flex items-center gap-1">
                  <Construction className="w-3.5 h-3.5" />
                  CONFIGURATION
                </span>
                <h3 className="text-lg font-black text-[#050505] uppercase">
                  WALL PARAMETERS
                </h3>
              </div>

              {/* Sliders and Toggles */}
              <div className="flex flex-col gap-6 w-full text-left">
                {/* Length Input */}
                <div className="flex flex-col gap-1.5 w-full">
                  <div className="flex justify-between items-center text-xs font-black text-black/80 tracking-wide">
                    <span>WALL LENGTH</span>
                    <span className="text-[#B5451B] text-sm font-mono">{wallLength} FEET</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setWallLength((prev) => Math.max(5, prev - 1))}
                      className="p-2 border border-black/10 bg-black/5 hover:bg-black/10 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5 text-black" />
                    </button>
                    <input
                      type="range"
                      min="5"
                      max="120"
                      value={wallLength}
                      onChange={(e) => setWallLength(parseInt(e.target.value, 10))}
                      className="flex-1 accent-[#B5451B] h-1.5 bg-black/10 rounded-full cursor-pointer outline-none"
                    />
                    <button
                      onClick={() => setWallLength((prev) => Math.min(120, prev + 1))}
                      className="p-2 border border-black/10 bg-black/5 hover:bg-black/10 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-black" />
                    </button>
                  </div>
                </div>

                {/* Height Input */}
                <div className="flex flex-col gap-1.5 w-full">
                  <div className="flex justify-between items-center text-xs font-black text-black/80 tracking-wide">
                    <span>WALL HEIGHT</span>
                    <span className="text-[#B5451B] text-sm font-mono">{wallHeight} FEET</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setWallHeight((prev) => Math.max(3, prev - 1))}
                      className="p-2 border border-black/10 bg-black/5 hover:bg-black/10 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5 text-black" />
                    </button>
                    <input
                      type="range"
                      min="3"
                      max="30"
                      value={wallHeight}
                      onChange={(e) => setWallHeight(parseInt(e.target.value, 10))}
                      className="flex-1 accent-[#B5451B] h-1.5 bg-black/10 rounded-full cursor-pointer outline-none"
                    />
                    <button
                      onClick={() => setWallHeight((prev) => Math.min(30, prev + 1))}
                      className="p-2 border border-black/10 bg-black/5 hover:bg-black/10 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-black" />
                    </button>
                  </div>
                </div>

                {/* Thickness Toggle */}
                <div className="flex flex-col gap-2 w-full">
                  <span className="text-xs font-black text-black/80 tracking-wide">
                    WALL THICKNESS LAYERS
                  </span>
                  <div className="flex border border-black/10 rounded-[4px] p-0.5 bg-black/[0.02]">
                    <button
                      type="button"
                      onClick={() => setWallThickness("single")}
                      className={`flex-1 py-2.5 text-center text-xs font-extrabold tracking-wider rounded-[2px] transition-all cursor-pointer ${
                        wallThickness === "single"
                          ? "bg-[#B5451B] text-white shadow-sm"
                          : "text-black/50 hover:text-black hover:bg-black/5"
                      }`}
                    >
                      SINGLE WYTHE (4" DEPTH)
                    </button>
                    <button
                      type="button"
                      onClick={() => setWallThickness("double")}
                      className={`flex-1 py-2.5 text-center text-xs font-extrabold tracking-wider rounded-[2px] transition-all cursor-pointer ${
                        wallThickness === "double"
                          ? "bg-[#B5451B] text-white shadow-sm"
                          : "text-black/50 hover:text-black hover:bg-black/5"
                      }`}
                    >
                      DOUBLE WYTHE (9" DEPTH)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Model & Outputs */}
          <div className="flex flex-col justify-between bg-white border border-black/10 rounded-[6px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div className="flex flex-col gap-6 h-full justify-between">
              
              {/* Visual Wall Model */}
              <div className="w-full">
                {renderVisualWall()}
              </div>

              {/* Estimate Results */}
              <div className="grid grid-cols-3 gap-4 bg-black/[0.02] border border-black/5 p-5 rounded-[4px] w-full text-left">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                    BRICKS NEEDED
                  </span>
                  <span className="font-sans font-black text-lg sm:text-2xl text-[#050505]">
                    {bricksNeeded.toLocaleString()}
                  </span>
                  <span className="text-[7px] text-black/50 font-bold font-mono">
                    (INCL. 10% WASTE)
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 border-l border-black/5 pl-4">
                  <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                    ESTIMATED COST
                  </span>
                  <span className="font-sans font-black text-lg sm:text-2xl text-[#B5451B]">
                    ${Math.ceil(costEstimate).toLocaleString()}
                  </span>
                  <span className="text-[7px] text-black/50 font-bold font-mono">
                    (@ $4.99/UNIT)
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 border-l border-black/5 pl-4">
                  <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                    MORTAR BAGS
                  </span>
                  <span className="font-sans font-black text-lg sm:text-2xl text-[#050505]">
                    {mortarEstimate}
                  </span>
                  <span className="text-[7px] text-black/50 font-bold font-mono">
                    (TYPE N MIX)
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
