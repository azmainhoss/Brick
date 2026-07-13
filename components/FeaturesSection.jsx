"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Thermometer, Cpu, Play, RotateCcw, Heart, Award } from "lucide-react";

export default function FeaturesSection() {
  const containerRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  // DX Ball Game States
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const [highScore, setHighScore] = useState(0);

  // References for mutable game states inside the animation loop
  const isPlayingRef = useRef(false);
  const gameOverRef = useRef(false);
  const victoryRef = useRef(false);
  const hasAutoStartedRef = useRef(false);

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
  const canvasRef = useRef(null);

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
      speed: 4.5,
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
    // Launch ball automatically upwards
    const ball = ballRef.current;
    ball.active = true;
    ball.dx = (Math.random() * 2 - 1) * ball.speed;
    ball.dy = -ball.speed;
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
      if (!p) continue;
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
          if (
            ball.x > b.x - ball.radius &&
            ball.x < b.x + brickWidth + ball.radius &&
            ball.y > b.y - ball.radius &&
            ball.y < b.y + brickHeight + ball.radius
          ) {
            ball.dy = -ball.dy;
            b.status = 0;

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

    if (ball.active) {
      ball.x += ball.dx;
      ball.y += ball.dy;

      if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvasWidth) {
        ball.dx = -ball.dx;
      }

      if (ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
      }

      if (
        ball.y + ball.radius >= paddle.y &&
        ball.y - ball.radius <= paddle.y + paddle.height &&
        ball.x >= paddle.x &&
        ball.x <= paddle.x + paddle.width
      ) {
        const hitPos = (ball.x - paddle.x) / paddle.width;
        const angle = -Math.PI * 0.15 - hitPos * (Math.PI * 0.7);
        ball.dx = ball.speed * Math.cos(angle);
        ball.dy = ball.speed * Math.sin(angle);
      }

      if (ball.y + ball.radius > canvasHeight) {
        setLives((prev) => {
          const nextLives = prev - 1;
          if (nextLives <= 0) {
            setGameOver(true);
            setIsPlaying(false);
          } else {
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
      ball.x = paddle.x + paddle.width / 2;
      ball.y = paddle.y - 10;
    }

    collisionDetection();

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) drawAll(ctx);
    }

    requestAnimationFrame(gameLoop);
  };

  // GSAP animations and IntersectionObserver scroll trigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = [card1Ref.current, card2Ref.current, card3Ref.current];
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // IntersectionObserver to auto start game
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            // Initialize game and auto-launch the ball!
            setScore(0);
            setLives(3);
            setGameOver(false);
            setVictory(false);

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

            ballRef.current = {
              x: 240,
              y: 320,
              dx: (Math.random() * 2 - 1) * 4.5,
              dy: -4.5,
              radius: 6,
              speed: 4.5,
              active: true,
            };

            paddleRef.current = {
              x: 190,
              y: 340,
              width: 100,
              height: 10,
            };

            particlesRef.current = [];
            setIsPlaying(true);
          }
        } else {
          hasAutoStartedRef.current = false;
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // Track canvas initialization
  useEffect(() => {
    initGame();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) drawAll(ctx);
    }
  }, []);

  // Track cursor pointer events to move the paddle
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isPlayingRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const relativeX = ((e.clientX - rect.left) / rect.width) * canvasWidth;

      const paddle = paddleRef.current;
      let targetX = relativeX - paddle.width / 2;
      
      if (targetX < 0) targetX = 0;
      if (targetX > canvasWidth - paddle.width) {
        targetX = canvasWidth - paddle.width;
      }
      
      paddle.x = targetX;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      requestAnimationFrame(gameLoop);
    }
  }, [isPlaying]);

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#050505] flex items-center py-24 px-6 md:px-16 lg:px-24 z-10 overflow-hidden bg-grid"
    >
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full spotlight pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        
        {/* Left Side: DX Ball Game Console (replacing Pedestal with anc.png) */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative min-h-[450px]">
          {/* Spotlight Cone */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-[420px] bg-gradient-to-b from-[#E8601C]/10 via-[#B5451B]/2 to-transparent blur-md pointer-events-none -z-10"></div>

          {/* DX Ball Game Console Wrapper */}
          <div className="w-full max-w-[500px] flex flex-col items-center bg-[#0C0C0C] border border-white/10 hover:border-[#B5451B]/30 rounded-[4px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10 transition-all duration-300">
            
            {/* Console Header */}
            <div className="w-full text-left mb-4 border-b border-white/5 pb-2">
              <span className="text-[10px] font-black tracking-[0.25em] text-[#E8601C] uppercase">
                TEST INTEGRITY
              </span>
              <h3 className="text-lg font-black text-white uppercase">
                DX BRICK BREAKER GAME
              </h3>
            </div>

            {/* Canvas Viewport */}
            <div 
              className="relative border border-white/10 rounded-[4px] overflow-hidden bg-black cursor-crosshair w-full max-w-[480px]"
              onClick={handleCanvasClick}
            >
              <canvas
                ref={canvasRef}
                width={canvasWidth}
                height={canvasHeight}
                className="block w-full h-auto bg-black"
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

            {/* Stats Bar below the canvas */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4 w-full mt-4 text-center">
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black tracking-[0.18em] text-white/40 block mb-1">
                  LIVES LEFT
                </span>
                <div className="flex gap-1 text-[#B5451B]">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Heart
                      key={i}
                      className={`w-4 h-4 ${i < lives ? "fill-[#B5451B] text-[#B5451B]" : "text-white/10"}`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col items-center border-l border-white/5">
                <span className="text-[9px] font-black tracking-[0.18em] text-white/40 block mb-1">
                  SCORE
                </span>
                <span className="font-sans font-black text-xl text-white leading-none">
                  {score}
                </span>
              </div>
              
              <div className="flex flex-col items-center border-l border-white/5">
                <span className="text-[9px] font-black tracking-[0.18em] text-white/40 block mb-1">
                  RECORD HIGH
                </span>
                <span className="font-sans font-black text-lg text-white/85 flex items-center gap-1 leading-none">
                  <Award className="w-3.5 h-3.5 text-[#B5451B]" />
                  {highScore}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Editorial Feature Details */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="flex flex-col items-start mb-4">
            <span className="text-[#E8601C] font-extrabold tracking-[0.35em] text-xs uppercase mb-2">
              PHYSICAL SPECIFICATIONS
            </span>
            <h2 className="font-sans font-black text-4xl sm:text-5xl uppercase text-white tracking-tight leading-none">
              BUILT FOR CIVIC STABILITY
            </h2>
          </div>

          {/* Feature Card 1 */}
          <div
            ref={card1Ref}
            className="group p-6 md:p-8 bg-[#0A0A0A] border border-white/5 hover:border-[#B5451B]/30 rounded-[4px] shadow-[0_10px_35px_rgba(0,0,0,0.5)] transition-all duration-500 hover:translate-x-2"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 bg-[#B5451B]/10 rounded-[3px] text-[#E8601C] group-hover:bg-[#B5451B]/20 transition-all duration-300 shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-lg md:text-xl text-white tracking-tight mb-2 uppercase">
                  Unmatched Structural Integrity
                </h3>
                <p className="font-sans text-white/50 text-sm leading-relaxed">
                  Engineered to outlast transient design trends, hardware updates, and temporary civilizations. A monolithic solid that stays solid.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div
            ref={card2Ref}
            className="group p-6 md:p-8 bg-[#0A0A0A] border border-white/5 hover:border-[#B5451B]/30 rounded-[4px] shadow-[0_10px_35px_rgba(0,0,0,0.5)] transition-all duration-500 hover:translate-x-2"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 bg-[#B5451B]/10 rounded-[3px] text-[#E8601C] group-hover:bg-[#B5451B]/20 transition-all duration-300 shrink-0">
                <Thermometer className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-lg md:text-xl text-white tracking-tight mb-2 uppercase">
                  Thermal Excellence
                </h3>
                <p className="font-sans text-white/50 text-sm leading-relaxed">
                  Keeps cool. Holds warmth. A masterclass in passive solar heat capture and structural climate intelligence, fired directly into clay pores.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Card 3 */}
          <div
            ref={card3Ref}
            className="group p-6 md:p-8 bg-[#0A0A0A] border border-white/5 hover:border-[#B5451B]/30 rounded-[4px] shadow-[0_10px_35px_rgba(0,0,0,0.5)] transition-all duration-500 hover:translate-x-2"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 bg-[#B5451B]/10 rounded-[3px] text-[#E8601C] group-hover:bg-[#B5451B]/20 transition-all duration-300 shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-lg md:text-xl text-white tracking-tight mb-2 uppercase">
                  Raw Authenticity
                </h3>
                <p className="font-sans text-white/50 text-sm leading-relaxed">
                  No subscriptions. No required firmware upgrades. No Bluetooth connectivity needed. Pure, unreduced physical function, since the Bronze Age.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @keyframes float-sway {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(0.8deg); }
        }
      `}</style>
    </section>
  );
}
