import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameState, Point, Direction } from '../types';
import { Trophy, RefreshCw, Play, Volume2 } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 5, y: 5 },
    direction: 'UP',
    score: 0,
    isGameOver: false,
    highScore: parseInt(localStorage.getItem('snake-high-score') || '0'),
    speed: INITIAL_SPEED
  });
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const isOnSnake = snake.some(s => s.x === newFood.x && s.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: generateFood([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]),
      direction: 'UP',
      score: 0,
      isGameOver: false,
      speed: INITIAL_SPEED
    }));
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || isPaused) return;

    setGameState(prev => {
      const head = { ...prev.snake[0] };
      switch (prev.direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check collisions
      const hitWall = head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
      const hitSelf = prev.snake.some(s => s.x === head.x && s.y === head.y);

      if (hitWall || hitSelf) {
        if (prev.score > prev.highScore) {
          localStorage.setItem('snake-high-score', prev.score.toString());
        }
        return { ...prev, isGameOver: true, highScore: Math.max(prev.score, prev.highScore) };
      }

      const newSnake = [head, ...prev.snake];
      const ateFood = head.x === prev.food.x && head.y === prev.food.y;

      if (ateFood) {
        const newScore = prev.score + 10;
        return {
          ...prev,
          snake: newSnake,
          food: generateFood(newSnake),
          score: newScore,
          speed: Math.max(50, prev.speed - SPEED_INCREMENT)
        };
      } else {
        newSnake.pop();
        return { ...prev, snake: newSnake };
      }
    });
  }, [gameState.isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const interval = setInterval(moveSnake, gameState.speed);
    return () => clearInterval(interval);
  }, [moveSnake, gameState.speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        switch (e.key) {
          case 'ArrowUp': case 'w': return prev.direction !== 'DOWN' ? { ...prev, direction: 'UP' } : prev;
          case 'ArrowDown': case 's': return prev.direction !== 'UP' ? { ...prev, direction: 'DOWN' } : prev;
          case 'ArrowLeft': case 'a': return prev.direction !== 'RIGHT' ? { ...prev, direction: 'LEFT' } : prev;
          case 'ArrowRight': case 'd': return prev.direction !== 'LEFT' ? { ...prev, direction: 'RIGHT' } : prev;
          case ' ': setIsPaused(p => !p); return prev;
          default: return prev;
        }
      });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Canvas Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * blockSize, 0);
      ctx.lineTo(i * blockSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * blockSize);
      ctx.lineTo(canvas.width, i * blockSize);
      ctx.stroke();
    }

    // Draw snake
    gameState.snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#06b6d4' : '#e11d48'; // cyan-500 : pink-600
      
      // Glow effect for head
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#22d3ee';
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      const r = 4; // Round corners
      ctx.roundRect(
        segment.x * blockSize + 2, 
        segment.y * blockSize + 2, 
        blockSize - 4, 
        blockSize - 4, 
        isHead ? 6 : 4
      );
      ctx.fill();
    });

    // Draw food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#f43f5e';
    ctx.fillStyle = '#f43f5e'; // pink-500
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * blockSize + blockSize / 2,
      gameState.food.y * blockSize + blockSize / 2,
      blockSize / 2 - 4,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [gameState]);

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-[400px] mb-6 font-mono">
        <div className="glass-panel px-4 py-2 rounded-lg neon-border-cyan">
          <span className="text-[10px] uppercase tracking-widest text-cyan-400 block mb-1">Score</span>
          <span className="text-2xl font-bold text-white">{gameState.score}</span>
        </div>
        <div className="glass-panel px-4 py-2 rounded-lg border-white/5">
          <span className="text-[10px] uppercase tracking-widest text-pink-400 block mb-1 flex items-center gap-1">
             <Trophy size={10} /> Best
          </span>
          <span className="text-2xl font-bold text-white">{gameState.highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-xl neon-border-cyan cursor-none transition-all duration-500 group-hover:scale-[1.01]"
        />

        <AnimatePresence>
          {(isPaused || gameState.isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-xl flex items-center justify-center z-10"
            >
              <div className="text-center p-8">
                {gameState.isGameOver ? (
                  <>
                    <h2 className="text-4xl font-bold text-white mb-2 neon-text-pink">SYSTEM CRASH</h2>
                    <p className="text-slate-400 mb-6 font-mono">SEGMENT COLLISION DETECTED</p>
                    <button 
                      onClick={resetGame}
                      className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-8 py-3 rounded-full font-bold transition-all active:scale-95 neon-border-pink mx-auto"
                    >
                      <RefreshCw size={20} /> REBOOT
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-4xl font-bold text-white mb-2 neon-text-cyan">PAUSED</h2>
                    <p className="text-slate-400 mb-6 font-mono">SYSTEM STANDBY</p>
                    <button 
                      onClick={() => setIsPaused(false)}
                      className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-full font-bold transition-all active:scale-95 neon-border-cyan mx-auto"
                    >
                      <Play size={20} fill="white" /> RESUME
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Legend */}
      <div className="mt-8 grid grid-cols-2 gap-4 text-slate-500 font-mono text-[10px] uppercase tracking-widest">
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 justify-center">
              <span className="w-6 h-6 flex items-center justify-center border border-white/20 rounded">W</span>
            </div>
            <div className="flex gap-1">
              <span className="w-6 h-6 flex items-center justify-center border border-white/20 rounded">A</span>
              <span className="w-6 h-6 flex items-center justify-center border border-white/20 rounded">S</span>
              <span className="w-6 h-6 flex items-center justify-center border border-white/20 rounded">D</span>
            </div>
          </div>
          <span>Navigation</span>
        </div>
        <div className="flex items-center gap-3 border-l border-white/10 pl-6">
          <span className="px-3 py-1 border border-white/20 rounded">SPACE</span>
          <span>Pause / Start</span>
        </div>
      </div>
    </div>
  );
}
