"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Award, Heart, Plus, Minus, Layers, Construction } from "lucide-react";

export default function DxBallSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const [highScore, setHighScore] = useState(0);

  // Brick Calculator States
  const [wallLength, setWallLength] = useState(30); // feet
  const [wallHeight, setWallHeight] = useState(10); // feet
  const [wallThickness, setWallThickness] = useState("single"); // "single" or "double"

  // References for mutable game states inside the animation loop
  const isPlayingRef = useRef(false);
  const gameOverRef = useRef(false);
  const victoryRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    gameOverRef.current = gameOver;
  }, [gameOver]);

  useEffect(() => {
    victoryRef.current = victory;
  }, [victory]);

  const canvasWidth = 480;
  const canvasHeight = 360;

  // Ball states
  const ballRef = useRef({ x: 240, y: 320, dx: 0, dy: 0, radius: 6, speed: 4.5, active: false });
  // Paddle states
  const paddleRef = useRef({ x: 190, y: 340, width: 100, height: 10 });
  // Bricks state grid (4 rows, 8 columns)
  const brickRows = 4;
  const brickCols = 8;
  const brickWidth = 52;
  const brickHeight = 16;
  const brickPadding = 5;
  const brickOffsetTop = 40;
  const brickOffsetLeft = 15;
  const bricksRef = useRef([]);

  const particlesRef = useRef([]);

  // Load high score from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("dxball_highscore");
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const initGame = () => {
    const bricks = [];
    for (let c = 0; c < brickCols; c++) {
      bricks[c] = [];
      for (let r = 0; r < brickRows; r++) {
        bricks[c][r] = {
          x: c * (brickWidth + brickPadding) + brickOffsetLeft,
          y: r * (brickHeight + brickPadding) + brickOffsetTop,
          status: 1,
        };
      }
    }
    bricksRef.current = bricks;

    // Reset ball positions
    ballRef.current = {
      x: 240,
      y: 320,
      dx: 0,
      dy: 0,
      radius: 6,
      speed: 4.5, // Reset speed
      active: false,
    };

    // Reset paddle
    paddleRef.current = {
      x: 190,
      y: 340,
      width: 100,
      height: 10,
    };

    particlesRef.current = [];
  };

  const handleStart = () => {
    setScore(0);
    setLives(3);
    setGameOver(false);
    setVictory(false);
    initGame();
    setIsPlaying(true);
  };

  const handleCanvasClick = () => {
    const ball = ballRef.current;
    if (isPlaying && !ball.active) {
      ball.active = true;
      ball.dx = (Math.random() * 2 - 1) * ball.speed;
      ball.dy = -ball.speed;
    }
  };

  const drawAll = (ctx) => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Draw Bricks (Terracotta clay blocks)
    const bricks = bricksRef.current;
    for (let c = 0; c < brickCols; c++) {
      for (let r = 0; r < brickRows; r++) {
        const b = bricks[c]?.[r];
        if (b && b.status === 1) {
          const brickX = b.x;
          const brickY = b.y;

          ctx.fillStyle = "#B5451B";
          ctx.fillRect(brickX, brickY, brickWidth, brickHeight);

          // Embossed white top rim and dark base shadows
          ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
          ctx.lineWidth = 1;
          ctx.strokeRect(brickX + 1, brickY + 1, brickWidth - 2, brickHeight - 2);

          ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
          ctx.fillRect(brickX + 1, brickY + 1, brickWidth - 2, 3);
        }
      }
    }

    // Draw Paddle (Industrial black block)
    const paddle = paddleRef.current;
    ctx.fillStyle = "#050505";
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(paddle.x + 1, paddle.y + 1, paddle.width - 2, paddle.height - 2);

    // Draw Ball (Glowing orange steel)
    const ball = ballRef.current;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#E8601C";
    ctx.fill();
    ctx.closePath();

    // Draw ball gloss highlight
    ctx.beginPath();
    ctx.arc(ball.x - 2, ball.y - 2, 2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    ctx.fill();
    ctx.closePath();

    // Update and draw explosion particles
    const particles = particlesRef.current;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // Gravity
      p.alpha -= 0.015;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      ctx.restore();
    }
  };

  const createExplosion = (x, y) => {
    const colors = ["#B5451B", "#E8601C", "#F5824C", "#8C2F0E"];
    for (let i = 0; i < 15; i++) {
      particlesRef.current.push({
        x: x + brickWidth / 2,
        y: y + brickHeight / 2,
        size: Math.random() * 3 + 2,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.7) * 4,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  };

  const collisionDetection = () => {
    const bricks = bricksRef.current;
    const ball = ballRef.current;
    let allCleared = true;

    for (let c = 0; c < brickCols; c++) {
      for (let r = 0; r < brickRows; r++) {
        const b = bricks[c]?.[r];
        if (b && b.status === 1) {
          allCleared = false;
          // Ball center coordinates compared to brick bounds
          if (
            ball.x > b.x - ball.radius &&
            ball.x < b.x + brickWidth + ball.radius &&
            ball.y > b.y - ball.radius &&
            ball.y < b.y + brickHeight + ball.radius
          ) {
            // Reverse velocity direction
            ball.dy = -ball.dy;
            b.status = 0;

            // Dynamically scale ball velocity speed on hit
            const prevAngle = Math.atan2(ball.dy, ball.dx);
            ball.speed = Math.min(8.5, ball.speed + 0.18);
            ball.dx = ball.speed * Math.cos(prevAngle);
            ball.dy = ball.speed * Math.sin(prevAngle);

            createExplosion(b.x, b.y);

            setScore((prev) => {
              const newScore = prev + 50;
              if (newScore > highScore) {
                setHighScore(newScore);
                localStorage.setItem("dxball_highscore", newScore.toString());
              }
              return newScore;
            });
          }
        }
      }
    }

    if (allCleared && isPlayingRef.current) {
      setVictory(true);
      setIsPlaying(false);
    }
  };

  const gameLoop = () => {
    if (!isPlayingRef.current || gameOverRef.current || victoryRef.current) return;

    const ball = ballRef.current;
    const paddle = paddleRef.current;

    // Movement if launched
    if (ball.active) {
      ball.x += ball.dx;
      ball.y += ball.dy;

      // Bounce left/right boundaries
      if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvasWidth) {
        ball.dx = -ball.dx;
      }

      // Bounce top boundary
      if (ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
      }

      // Paddle boundary collision
      if (
        ball.y + ball.radius >= paddle.y &&
        ball.y - ball.radius <= paddle.y + paddle.height &&
        ball.x >= paddle.x &&
        ball.x <= paddle.x + paddle.width
      ) {
        // Compute bounce angle depending on paddle hit position
        const hitPos = (ball.x - paddle.x) / paddle.width; // 0.0 to 1.0
        const angle = -Math.PI * 0.15 - hitPos * (Math.PI * 0.7); // scale bounce angles
        ball.dx = ball.speed * Math.cos(angle);
        ball.dy = ball.speed * Math.sin(angle);
      }

      // Fall off bottom boundary (lose life)
      if (ball.y + ball.radius > canvasHeight) {
        setLives((prev) => {
          const nextLives = prev - 1;
          if (nextLives <= 0) {
            setGameOver(true);
            setIsPlaying(false);
          } else {
            // Soft reset ball parameters
            ballRef.current = {
              ...ballRef.current,
              x: paddle.x + paddle.width / 2,
              y: paddle.y - 12,
              dx: 0,
              dy: 0,
              active: false,
            };
          }
          return nextLives;
        });
      }
    } else {
      // Pin ball to center of moving paddle
      ball.x = paddle.x + paddle.width / 2;
      ball.y = paddle.y - 10;
    }

    collisionDetection();

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      drawAll(ctx);
    }

    requestAnimationFrame(gameLoop);
  };

  useEffect(() => {
    initGame();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      drawAll(ctx);
    }
  }, []);

  // Track cursor pointer events to move the paddle
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isPlayingRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;

      const paddle = paddleRef.current;
      // Align paddle center to cursor
      let targetX = relativeX - paddle.width / 2;
      
      // Keep paddle in bounds
      if (targetX < 0) targetX = 0;
      if (targetX > canvasWidth - paddle.width) {
        targetX = canvasWidth - paddle.width;
      }
      
      paddle.x = targetX;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeMouseMoveListener?.("mousemove", handleMouseMove) || window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      requestAnimationFrame(gameLoop);
    }
  }, [isPlaying]);

  // Brick Calculator Calculations
  const thicknessFactor = wallThickness === "double" ? 2 : 1;
  const rawBricksNeeded = wallLength * wallHeight * 7 * thicknessFactor;
  const bricksNeeded = Math.ceil(rawBricksNeeded * 1.1); // 10% wastage multiplier
  const mortarEstimate = Math.ceil(bricksNeeded / 30); // 30 bricks per bag
  const costEstimate = bricksNeeded * 4.99;

  // Live wall bonds rendering block
  const renderVisualWall = () => {
    const rows = Math.min(8, Math.max(3, Math.floor(wallHeight / 3)));
    const cols = Math.min(15, Math.max(5, Math.floor(wallLength / 4)));
    
    return (
      <div className="flex flex-col gap-1 w-full bg-[#050505]/5 border border-black/5 p-3 rounded-[4px] items-center justify-center overflow-hidden h-32 relative">
        <div className="absolute top-2 left-3 text-[8px] font-black text-black/30 tracking-widest uppercase">
          LIVE WALL MODEL
        </div>
        <div className="flex flex-col gap-0.5 w-full max-w-sm mt-3">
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
                    className="h-2 bg-[#B5451B] border-[0.5px] border-[#8C2F0E] rounded-[0.5px] shadow-sm transition-all duration-300"
                    style={{
                      width: cIdx === 0 && isOdd ? "10px" : "20px",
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
      id="dxball"
      ref={containerRef}
      className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center py-24 px-6 md:px-16 lg:px-24 z-10 overflow-hidden bg-grid-light border-t border-black/5"
    >
      <div className="max-w-7xl w-full flex flex-col items-center gap-12">
        
        {/* Top Title Section */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[#B5451B] font-extrabold tracking-[0.35em] text-xs uppercase mb-2">
            UTILITIES & AMUSEMENTS
          </span>
          <h2 className="font-sans font-black text-4xl sm:text-5xl uppercase text-[#050505] tracking-tight leading-none mb-4">
            ALIGNMENT & ESTIMATION
          </h2>
          <p className="font-sans text-black/60 text-sm md:text-base leading-relaxed max-w-xl">
            Test the structural integrity of monolith layers in the brick-breaker game, or estimate your project's physical allocation requirements below.
          </p>
        </div>

        {/* Horizontal Split Layout: Gamified Calculator Left, Game Console Right */}
        <div className="w-full flex flex-col xl:flex-row items-stretch justify-center gap-8 relative z-20">
          
          {/* LEFT COLUMN: Gamified Brick Calculator */}
          <div className="w-full xl:w-[50%] flex flex-col justify-between bg-white border border-black/10 rounded-[6px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            
            {/* Header info */}
            <div className="w-full text-left mb-4 border-b border-black/5 pb-2">
              <span className="text-[10px] font-black tracking-[0.25em] text-[#B5451B] uppercase flex items-center gap-1">
                <Construction className="w-3.5 h-3.5" />
                CONSTRUCTION ESTIMATE
              </span>
              <h3 className="text-lg font-black text-[#050505] uppercase">
                BRICK QUANTITY CALCULATOR
              </h3>
            </div>

            {/* LIVE WALL Bond pattern rendering box */}
            <div className="mb-5 w-full">
              {renderVisualWall()}
            </div>

            {/* Inputs sliders (No boxes, pure game style controllers) */}
            <div className="flex flex-col gap-4 w-full text-left mb-6">
              
              {/* Wall Length Input */}
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-center text-xs font-black text-black/80 tracking-wide">
                  <span>WALL LENGTH (FEET)</span>
                  <span className="text-[#B5451B] text-sm font-mono">{wallLength} FT</span>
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

              {/* Wall Height Input */}
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-center text-xs font-black text-black/80 tracking-wide">
                  <span>WALL HEIGHT (FEET)</span>
                  <span className="text-[#B5451B] text-sm font-mono">{wallHeight} FT</span>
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

              {/* Thickness toggle tabs (No box input!) */}
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-xs font-black text-black/80 tracking-wide">
                  WALL THICKNESS LAYERS
                </span>
                <div className="flex border border-black/10 rounded-[4px] p-0.5 bg-black/[0.02]">
                  <button
                    type="button"
                    onClick={() => setWallThickness("single")}
                    className={`flex-1 py-2 text-center text-xs font-extrabold tracking-wider rounded-[2px] transition-all cursor-pointer ${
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
                    className={`flex-1 py-2 text-center text-xs font-extrabold tracking-wider rounded-[2px] transition-all cursor-pointer ${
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

            {/* Dynamic Results outputs */}
            <div className="grid grid-cols-3 gap-3 bg-black/[0.02] border border-black/5 p-4 rounded-[4px] w-full text-left">
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                  BRICKS NEEDED
                </span>
                <span className="font-sans font-black text-base sm:text-xl text-[#050505]">
                  {bricksNeeded.toLocaleString()}
                </span>
                <span className="text-[7px] text-black/50 font-bold font-mono">
                  (INCL. 10% WASTE)
                </span>
              </div>

              <div className="flex flex-col gap-0.5 border-l border-black/5 pl-3">
                <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                  ESTIMATED COST
                </span>
                <span className="font-sans font-black text-base sm:text-xl text-[#B5451B]">
                  ${Math.ceil(costEstimate).toLocaleString()}
                </span>
                <span className="text-[7px] text-black/50 font-bold font-mono">
                  (@ $4.99/UNIT)
                </span>
              </div>

              <div className="flex flex-col gap-0.5 border-l border-black/5 pl-3">
                <span className="text-[8px] font-black text-black/40 tracking-wider uppercase">
                  MORTAR BAGS
                </span>
                <span className="font-sans font-black text-base sm:text-xl text-[#050505]">
                  {mortarEstimate}
                </span>
                <span className="text-[7px] text-black/50 font-bold font-mono">
                  (TYPE N MIX)
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: DX Ball Brick Breaker Game Console */}
          <div className="w-full xl:w-[50%] flex flex-col items-center bg-white border border-black/10 rounded-[6px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            
            <div className="w-full text-left mb-4 border-b border-black/5 pb-2">
              <span className="text-[10px] font-black tracking-[0.25em] text-[#B5451B] uppercase">
                TEST INTEGRITY
              </span>
              <h3 className="text-lg font-black text-[#050505] uppercase">
                DX BRICK BREAKER GAME
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 w-full justify-center">
              {/* Canvas Viewport */}
              <div 
                className="relative border border-black/10 rounded-[4px] overflow-hidden bg-white cursor-crosshair shrink-0"
                onClick={handleCanvasClick}
              >
                <canvas
                  ref={canvasRef}
                  width={canvasWidth}
                  height={canvasHeight}
                  className="block max-w-full"
                />

                {/* Inactive overlay screen */}
                {(!isPlaying || gameOver || victory) && (
                  <div className="absolute inset-0 bg-[#050505]/95 flex flex-col justify-center items-center p-4 text-center">
                    {gameOver && (
                      <>
                        <h3 className="font-sans font-black text-2xl text-white uppercase tracking-tight mb-2">
                          OUT OF LIVES
                        </h3>
                        <p className="text-white/60 text-xs mb-6">
                          Final Score: {score}
                        </p>
                      </>
                    )}
                    {victory && (
                      <>
                        <h3 className="font-sans font-black text-2xl text-[#E8601C] uppercase tracking-tight mb-2">
                          FOUNDATION LAID
                        </h3>
                        <p className="text-white/60 text-xs mb-6">
                          You cleared all bricks! Score: {score}
                        </p>
                      </>
                    )}
                    {!isPlaying && !gameOver && !victory && (
                      <>
                        <h3 className="font-sans font-black text-xl text-white uppercase tracking-[0.2em] mb-2">
                          DX BRICK BREAKER
                        </h3>
                        <p className="text-white/40 text-[10px] tracking-wide mb-6">
                          STEER PADDLE WITH CURSOR
                        </p>
                      </>
                    )}
                    
                    <button
                      onClick={handleStart}
                      className="px-6 py-3 bg-[#B5451B] hover:bg-[#E8601C] text-white text-xs font-black tracking-widest uppercase rounded-[2px] transition-colors duration-300 flex items-center gap-2 cursor-pointer border-none"
                    >
                      {gameOver || victory ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {gameOver || victory ? "REPLAY" : "LAUNCH GAME"}
                    </button>
                  </div>
                )}
              </div>

              {/* Game Stats */}
              <div className="flex-1 flex flex-row sm:flex-col justify-between sm:justify-start gap-4 text-left w-full">
                <div className="border-b border-black/5 pb-2.5 w-full">
                  <span className="text-[9px] font-black tracking-[0.18em] text-black/40 block mb-1">
                    LIVES LEFT
                  </span>
                  <div className="flex gap-1.5 text-[#B5451B]">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Heart
                        key={i}
                        className={`w-4.5 h-4.5 ${i < lives ? "fill-[#B5451B] text-[#B5451B]" : "text-black/10"}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="border-b border-black/5 pb-2.5 w-full">
                  <span className="text-[9px] font-black tracking-[0.18em] text-black/40 block mb-1">
                    GAME SCORE
                  </span>
                  <span className="font-sans font-black text-2xl text-[#050505]">
                    {score}
                  </span>
                </div>

                <div className="border-b border-black/5 pb-2.5 w-full">
                  <span className="text-[9px] font-black tracking-[0.18em] text-black/40 block mb-1">
                    RECORD HIGH
                  </span>
                  <span className="font-sans font-black text-lg text-black/85 flex items-center gap-1">
                    <Award className="w-4 h-4 text-[#B5451B]" />
                    {highScore}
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
