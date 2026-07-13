"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Award } from "lucide-react";

export default function GameSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);

  const isPlayingRef = useRef(false);
  const gameOverRef = useRef(false);

  // Sync state changes to loop references
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    gameOverRef.current = gameOver;
  }, [gameOver]);

  // Tetris dimensions
  const cols = 10;
  const rows = 20;
  const blockSize = 24; 

  const boardRef = useRef(
    Array.from({ length: rows }, () => Array(cols).fill(0))
  );

  const currentBlockRef = useRef({
    matrix: [[1, 1], [1, 1]],
    x: 4,
    y: 0,
  });

  const animationIdRef = useRef(null);
  const dropCounterRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    drawBoard();
    return () => cancelAnimationFrame(animationIdRef.current);
  }, []);

  const drawBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Technical grid lines
    ctx.strokeStyle = "rgba(0, 0, 0, 0.04)";
    ctx.lineWidth = 1;
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath();
      ctx.moveTo(c * blockSize, 0);
      ctx.lineTo(c * blockSize, rows * blockSize);
      ctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * blockSize);
      ctx.lineTo(cols * blockSize, r * blockSize);
      ctx.stroke();
    }

    // Landed block matrices
    boardRef.current.forEach((rowArr, y) => {
      rowArr.forEach((val, x) => {
        if (val > 0) {
          drawBrick(ctx, x, y, "#B5451B"); 
        }
      });
    });

    // Active block matrices
    if (isPlayingRef.current && !gameOverRef.current) {
      const block = currentBlockRef.current;
      block.matrix.forEach((rowArr, yOffset) => {
        rowArr.forEach((val, xOffset) => {
          if (val > 0) {
            drawBrick(ctx, block.x + xOffset, block.y + yOffset, "#E8601C"); 
          }
        });
      });
    }
  };

  const drawBrick = (ctx, x, y, color) => {
    const px = x * blockSize;
    const py = y * blockSize;

    ctx.fillStyle = color;
    ctx.fillRect(px + 1, py + 1, blockSize - 2, blockSize - 2);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 1, py + 1, blockSize - 2, blockSize - 2);

    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.fillRect(px + 1, py + 1, blockSize - 2, 4);
    
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(px + 1, py + blockSize - 5, blockSize - 2, 4);
  };

  const checkCollision = (bx, by, matrix) => {
    const board = boardRef.current;
    for (let y = 0; y < matrix.length; y++) {
      for (let x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x] > 0) {
          const boardX = bx + x;
          const boardY = by + y;

          if (boardX < 0 || boardX >= cols || boardY >= rows) {
            return true;
          }
          if (boardY >= 0 && board[boardY][boardX] > 0) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const rotateMatrix = (matrix) => {
    const n = matrix.length;
    const m = matrix[0].length;
    const rotated = Array.from({ length: m }, () => Array(n).fill(0));
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        rotated[c][n - 1 - r] = matrix[r][c];
      }
    }
    return rotated;
  };

  const mergeBlock = () => {
    const block = currentBlockRef.current;
    const board = boardRef.current;

    block.matrix.forEach((rowArr, yOffset) => {
      rowArr.forEach((val, xOffset) => {
        if (val > 0) {
          const boardY = block.y + yOffset;
          const boardX = block.x + xOffset;
          if (boardY >= 0) {
            board[boardY][boardX] = 1;
          }
        }
      });
    });
  };

  const clearLines = () => {
    const board = boardRef.current;
    let linesCleared = 0;

    for (let y = rows - 1; y >= 0; y--) {
      if (board[y].every((val) => val > 0)) {
        board.splice(y, 1);
        board.unshift(Array(cols).fill(0));
        linesCleared++;
        y++; 
      }
    }

    if (linesCleared > 0) {
      setScore((prev) => {
        const newScore = prev + linesCleared * 100;
        if (newScore > highScore) setHighScore(newScore);
        return newScore;
      });
    }
  };

  const spawnBlock = () => {
    // 5 classic layout shapes made of bricks
    const shapes = [
      [[1, 1], [1, 1]], // O (Foundation block)
      [[1, 1, 1, 1]], // I (Lintel brick)
      [[0, 1, 0], [1, 1, 1]], // T (Arch join)
      [[1, 0], [1, 0], [1, 1]], // L (Corner tile)
      [[1, 1, 0], [0, 1, 1]], // Z (Stair step)
    ];

    const matrix = shapes[Math.floor(Math.random() * shapes.length)];

    currentBlockRef.current = {
      matrix,
      x: Math.floor((cols - matrix[0].length) / 2),
      y: 0,
    };

    if (checkCollision(currentBlockRef.current.x, 0, matrix)) {
      setGameOver(true);
      setIsPlaying(false);
      isPlayingRef.current = false;
      cancelAnimationFrame(animationIdRef.current);
    }
  };

  const drop = () => {
    const block = currentBlockRef.current;
    if (checkCollision(block.x, block.y + 1, block.matrix)) {
      mergeBlock();
      clearLines();
      spawnBlock();
    } else {
      block.y++;
    }
    drawBoard();
  };

  const update = (time = 0) => {
    if (!isPlayingRef.current || gameOverRef.current) return;

    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;

    // Speed up block falling rate as score increases (600ms down to 120ms)
    const dropInterval = Math.max(120, 600 - Math.floor(score * 0.15));

    dropCounterRef.current += deltaTime;
    if (dropCounterRef.current > dropInterval) { 
      drop();
      dropCounterRef.current = 0;
    }

    animationIdRef.current = requestAnimationFrame(update);
  };

  const handleStart = () => {
    boardRef.current = Array.from({ length: rows }, () => Array(cols).fill(0));
    setScore(0);
    setGameOver(false);
    
    setIsPlaying(true);
    isPlayingRef.current = true;
    gameOverRef.current = false;

    spawnBlock();

    lastTimeRef.current = performance.now();
    animationIdRef.current = requestAnimationFrame(update);
  };

  const hasAutoStartedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            handleStart();
          }
        } else {
          hasAutoStartedRef.current = false;
          setIsPlaying(false);
          isPlayingRef.current = false;
          cancelAnimationFrame(animationIdRef.current);
        }
      },
      { threshold: 0.3 }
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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isPlayingRef.current || gameOverRef.current) return;

      // PREVENT DEFAULT: Block page scrolling when playing
      if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Space", " "].includes(e.key)) {
        e.preventDefault();
      }

      const block = currentBlockRef.current;

      if (e.key === "ArrowLeft") {
        if (!checkCollision(block.x - 1, block.y, block.matrix)) {
          block.x--;
        }
      } else if (e.key === "ArrowRight") {
        if (!checkCollision(block.x + 1, block.y, block.matrix)) {
          block.x++;
        }
      } else if (e.key === "ArrowDown") {
        drop(); // Acceleration drop
      } else if (e.key === "ArrowUp") {
        const rotated = rotateMatrix(block.matrix);
        if (!checkCollision(block.x, block.y, rotated)) {
          block.matrix = rotated;
        }
      }
      drawBoard();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="game"
      ref={containerRef}
      className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center py-24 px-6 md:px-16 lg:px-24 z-10 overflow-hidden bg-grid-light"
    >
      <div className="max-w-3xl w-full flex flex-col items-center gap-12 text-center">
        
        {/* Top Description */}
        <div className="flex flex-col items-center">
          <span className="text-[#B5451B] font-extrabold tracking-[0.35em] text-xs uppercase mb-2">
            INTERACTIVE BENCHMARK
          </span>
          <h2 className="font-sans font-black text-4xl sm:text-5xl uppercase text-[#050505] tracking-tight leading-none mb-4">
            CIVIC ARCHITECT
          </h2>
          <p className="font-sans text-black/60 text-sm md:text-base leading-relaxed max-w-xl">
            Test the structural load-bearing parameters of clay first-hand. Stack the bricks, clear lines, and build a permanent foundation. Use your keyboard <span className="font-bold text-[#B5451B]">← Down →</span> arrows to control. <span className="font-bold text-[#B5451B]">ArrowUp</span> rotates the brick.
          </p>
        </div>

        {/* Console view */}
        <div className="flex flex-col sm:flex-row items-center gap-8 bg-white border border-black/10 rounded-[6px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] relative z-20">
          
          <div className="relative border border-black/10 rounded-[4px] overflow-hidden bg-white">
            <canvas
              ref={canvasRef}
              width={240}
              height={480}
              className="block"
            />

            {!isPlaying && (
              <div className="absolute inset-0 bg-[#050505]/95 flex flex-col justify-center items-center p-4 text-center">
                {gameOver ? (
                  <>
                    <h3 className="font-sans font-black text-2xl text-white uppercase tracking-tight mb-2">
                      COLLAPSE
                    </h3>
                    <p className="text-white/60 text-xs mb-6">
                      Structure fell. Score: {score}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="font-sans font-black text-xl text-white uppercase tracking-[0.2em] mb-2">
                      READY TO BUILD
                    </h3>
                    <p className="text-white/40 text-[10px] tracking-wide mb-6">
                      PRESS START TO LAY THE CLAY
                    </p>
                  </>
                )}
                
                <button
                  onClick={handleStart}
                  className="px-6 py-3 bg-[#B5451B] hover:bg-[#E8601C] text-white text-xs font-black tracking-widest uppercase rounded-[2px] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                >
                  {gameOver ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {gameOver ? "REBUILD" : "START TEST"}
                </button>
              </div>
            )}
          </div>

          <div className="w-[180px] flex flex-col gap-6 text-left">
            <div className="border-b border-black/5 pb-4">
              <span className="text-[10px] font-black tracking-[0.2em] text-black/40 block mb-1">
                ALIGNMENT SCORE
              </span>
              <span className="font-sans font-black text-3xl text-[#050505]">
                {score}
              </span>
            </div>

            <div className="border-b border-black/5 pb-4">
              <span className="text-[10px] font-black tracking-[0.2em] text-black/40 block mb-1">
                RECORD HIGH
              </span>
              <span className="font-sans font-black text-xl text-black/80 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#B5451B]" />
                {highScore}
              </span>
            </div>

            <div className="text-[10px] leading-relaxed text-black/40 font-medium">
              <span className="font-bold text-[#B5451B] block mb-1">SPEC V.09:</span>
              Clay: 100% Monolith<br />
              Mortar: Dry Stacking<br />
              Water Absorption: &lt; 8%
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
