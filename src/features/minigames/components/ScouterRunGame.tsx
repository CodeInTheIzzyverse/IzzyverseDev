'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface ScouterRunGameProps {
  title: string;
  hint: string;
  startLabel: string;
  restartLabel: string;
  scoreLabel: string;
  bestLabel: string;
  gameOverLabel: string;
}

const STORAGE_KEY = 'izzyverse_scouter_run_best';
const GROUND_Y = 176;
const PENGUIN_X = 64;
const PENGUIN_SIZE = 30;
const CANVAS_W = 600;
const CANVAS_H = 220;

type ObstacleKind = 'bug' | 'rock' | 'drone' | 'crystal';

interface Obstacle {
  x: number;
  width: number;
  height: number;
  yOffset: number;
  kind: ObstacleKind;
  collected?: boolean;
  phase: number;
}

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  alpha: number;
}

const createInitialSnow = (): Snowflake[] =>
  Array.from({ length: 42 }, (_, idx) => ({
    x: (idx * 53) % CANVAS_W,
    y: (idx * 37) % GROUND_Y,
    size: idx % 3 === 0 ? 3 : 2,
    speedY: 22 + (idx % 5) * 9,
    driftX: -12 - (idx % 4) * 5,
    alpha: 0.35 + (idx % 4) * 0.16,
  }));

export const ScouterRunGame = ({
  title,
  hint,
  startLabel,
  restartLabel,
  scoreLabel,
  bestLabel,
  gameOverLabel,
}: ScouterRunGameProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const stateRef = useRef({
    running: false,
    y: GROUND_Y - PENGUIN_SIZE,
    vy: 0,
    speed: 230,
    spawnTimer: 1.0,
    score: 0,
    scroll: 0,
    elapsed: 0,
    obstacles: [] as Obstacle[],
    snow: createInitialSnow(),
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = Number(window.localStorage.getItem(STORAGE_KEY) || '0');
        if (Number.isFinite(saved) && saved > 0) setBest(saved);
      } catch {
        // Ignore storage failures
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerJump = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) return;
    if (s.y >= GROUND_Y - PENGUIN_SIZE - 2) {
      s.vy = -485;
    }
  }, []);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.running = true;
    s.y = GROUND_Y - PENGUIN_SIZE;
    s.vy = 0;
    s.speed = 235;
    s.spawnTimer = 0.8;
    s.score = 0;
    s.obstacles = [];
    setScore(0);
    setPhase('playing');
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawMountains = (scroll: number) => {
      // Far twilight arctic peaks (slow parallax)
      const farOffset = -(scroll * 0.14) % 240;
      for (let x = farOffset - 240; x < CANVAS_W + 240; x += 240) {
        ctx.fillStyle = '#18263A';
        ctx.beginPath();
        ctx.moveTo(x, GROUND_Y);
        ctx.lineTo(x + 75, 76);
        ctx.lineTo(x + 150, GROUND_Y);
        ctx.closePath();
        ctx.fill();

        // Snow cap on far peak
        ctx.fillStyle = '#B8CBE0';
        ctx.beginPath();
        ctx.moveTo(x + 75, 76);
        ctx.lineTo(x + 54, 104);
        ctx.lineTo(x + 68, 98);
        ctx.lineTo(x + 77, 106);
        ctx.lineTo(x + 95, 102);
        ctx.closePath();
        ctx.fill();

        // Secondary peak
        ctx.fillStyle = '#1D2F47';
        ctx.beginPath();
        ctx.moveTo(x + 110, GROUND_Y);
        ctx.lineTo(x + 185, 96);
        ctx.lineTo(x + 260, GROUND_Y);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#CFE0F2';
        ctx.beginPath();
        ctx.moveTo(x + 185, 96);
        ctx.lineTo(x + 165, 118);
        ctx.lineTo(x + 182, 114);
        ctx.lineTo(x + 205, 119);
        ctx.closePath();
        ctx.fill();
      }

      // Near dark slate ridges (medium parallax)
      const nearOffset = -(scroll * 0.34) % 200;
      for (let x = nearOffset - 200; x < CANVAS_W + 200; x += 200) {
        ctx.fillStyle = '#24364E';
        ctx.beginPath();
        ctx.moveTo(x, GROUND_Y);
        ctx.lineTo(x + 60, 126);
        ctx.lineTo(x + 125, GROUND_Y);
        ctx.closePath();
        ctx.fill();

        // Crisp white snow cap
        ctx.fillStyle = '#E6EEF7';
        ctx.beginPath();
        ctx.moveTo(x + 60, 126);
        ctx.lineTo(x + 44, 140);
        ctx.lineTo(x + 60, 136);
        ctx.lineTo(x + 76, 140);
        ctx.closePath();
        ctx.fill();
      }
    };

    const drawSnowGround = (scroll: number) => {
      // Bright snowy surface
      ctx.fillStyle = '#EAF1F8';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 10);
      // Soft icy blue sub-layer
      ctx.fillStyle = '#C7D8EB';
      ctx.fillRect(0, GROUND_Y + 10, CANVAS_W, 14);
      // Deep glacier shadow base
      ctx.fillStyle = '#8FA8C7';
      ctx.fillRect(0, GROUND_Y + 24, CANVAS_W, CANVAS_H - (GROUND_Y + 24));

      // Scrolling voxel snow bumps & ice pebbles
      const stripeOffset = -(scroll % 44);
      ctx.fillStyle = '#FFFFFF';
      for (let x = stripeOffset - 44; x < CANVAS_W + 44; x += 44) {
        ctx.fillRect(x, GROUND_Y - 2, 16, 4);
        ctx.fillStyle = '#DCE6F2';
        ctx.fillRect(x + 22, GROUND_Y + 5, 10, 3);
        ctx.fillStyle = '#FFFFFF';
      }
    };

    const drawPenguin = (y: number, running: boolean, elapsed: number) => {
      const grounded = y >= GROUND_Y - PENGUIN_SIZE - 1;
      const step = running && grounded ? Math.sin(elapsed * 18) * 3 : 0;

      // Ground shadow
      const shadowScale = Math.max(0.35, 1 - (GROUND_Y - PENGUIN_SIZE - y) / 90);
      ctx.fillStyle = 'rgba(22, 34, 52, 0.28)';
      ctx.fillRect(
        PENGUIN_X + (PENGUIN_SIZE * (1 - shadowScale)) / 2,
        GROUND_Y - 1,
        PENGUIN_SIZE * shadowScale,
        4,
      );

      // Feet
      ctx.fillStyle = '#F5BA47';
      ctx.fillRect(PENGUIN_X + 4, y + PENGUIN_SIZE - 2 + Math.max(0, step), 8, 4);
      ctx.fillRect(PENGUIN_X + 18, y + PENGUIN_SIZE - 2 + Math.max(0, -step), 8, 4);

      // Body silhouette
      ctx.fillStyle = '#1B2430';
      ctx.fillRect(PENGUIN_X, y, PENGUIN_SIZE, PENGUIN_SIZE - 1);
      // Tuft
      ctx.fillRect(PENGUIN_X + 12, y - 4, 5, 4);
      // White belly & face
      ctx.fillStyle = '#F5F7FA';
      ctx.fillRect(PENGUIN_X + 6, y + 6, 19, 19);
      // Golden beak
      ctx.fillStyle = '#FFC857';
      ctx.fillRect(PENGUIN_X + 21, y + 12, 9, 6);
      // Right eye
      ctx.fillStyle = '#0A0A0F';
      ctx.fillRect(PENGUIN_X + 19, y + 8, 4, 4);
      // Scouter ear unit (teal)
      ctx.fillStyle = '#2DD4BF';
      ctx.fillRect(PENGUIN_X - 4, y + 5, 4, 7);
      // Scouter strap (violet)
      ctx.fillStyle = '#7754F5';
      ctx.fillRect(PENGUIN_X - 1, y + 6, 8, 4);
      // Scouter translucent lens (sky blue)
      ctx.fillStyle = '#71B3FF';
      ctx.fillRect(PENGUIN_X + 6, y + 6, 10, 7);
      ctx.fillStyle = '#F5F7FA';
      ctx.fillRect(PENGUIN_X + 8, y + 8, 2, 2);
      ctx.fillRect(PENGUIN_X + 11, y + 8, 2, 2);
    };

    const drawObstacle = (obs: Obstacle, elapsed: number) => {
      if (obs.kind === 'crystal') {
        const cy = GROUND_Y - obs.yOffset + Math.sin(elapsed * 5 + obs.phase) * 4;
        ctx.fillStyle = '#2DD4BF';
        ctx.fillRect(obs.x + 2, cy + 2, 12, 12);
        ctx.fillStyle = '#A7F3E8';
        ctx.fillRect(obs.x + 5, cy + 5, 5, 5);
        return;
      }

      if (obs.kind === 'rock') {
        const ry = GROUND_Y - obs.height;
        // Jagged icy mountain boulder
        ctx.fillStyle = '#43556B';
        ctx.fillRect(obs.x, ry + 8, obs.width, obs.height - 8);
        ctx.fillStyle = '#586D87';
        ctx.fillRect(obs.x + 4, ry + 2, obs.width - 8, obs.height - 10);
        // Snow dusting on top of rock
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(obs.x + 4, ry, obs.width - 8, 5);
        ctx.fillRect(obs.x + 2, ry + 5, 8, 3);
        return;
      }

      if (obs.kind === 'drone') {
        const dy = GROUND_Y - obs.yOffset + Math.sin(elapsed * 6 + obs.phase) * 5;
        // Hovering frost drone / glitch bat
        ctx.fillStyle = '#7754F5';
        ctx.fillRect(obs.x - 5, dy + 4, 7, 5);
        ctx.fillRect(obs.x + obs.width - 2, dy + 4, 7, 5);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(obs.x, dy, obs.width, obs.height);
        ctx.fillStyle = '#71B3FF';
        ctx.fillRect(obs.x + 4, dy + 5, obs.width - 8, 4);
        ctx.fillStyle = '#FF5D73';
        ctx.fillRect(obs.x + 5, dy + 6, 3, 2);
        ctx.fillRect(obs.x + obs.width - 8, dy + 6, 3, 2);
        return;
      }

      // Rogue voxel bug
      const by = GROUND_Y - obs.height;
      const legBob = Math.sin(elapsed * 18 + obs.phase) > 0 ? 0 : 2;
      ctx.fillStyle = '#FF5D73';
      ctx.fillRect(obs.x, by + 4, obs.width, obs.height - 6);
      ctx.fillStyle = '#7754F5';
      ctx.fillRect(obs.x + 3, by, obs.width - 6, 6);
      ctx.fillStyle = '#F5F7FA';
      ctx.fillRect(obs.x + 4, by + 8, 4, 4);
      ctx.fillRect(obs.x + obs.width - 8, by + 8, 4, 4);
      // Tiny legs
      ctx.fillStyle = '#1B2430';
      ctx.fillRect(obs.x + 2, by + obs.height - 3 - legBob, 4, 3);
      ctx.fillRect(obs.x + obs.width - 6, by + obs.height - 3 + legBob, 4, 3);
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;
      s.elapsed += dt;

      // Deep arctic twilight sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      skyGrad.addColorStop(0, '#0B1324');
      skyGrad.addColorStop(0.55, '#15253E');
      skyGrad.addColorStop(1, '#243C5A');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Soft arctic moon / starlight
      ctx.fillStyle = 'rgba(234, 241, 248, 0.85)';
      ctx.beginPath();
      ctx.arc(495, 42, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(113, 179, 255, 0.16)';
      ctx.beginPath();
      ctx.arc(495, 42, 26, 0, Math.PI * 2);
      ctx.fill();

      // Parallax snow-capped mountains
      drawMountains(s.scroll);

      // Update & draw falling snowflakes
      s.snow.forEach((flake) => {
        flake.y += flake.speedY * dt;
        flake.x += (flake.driftX - (s.running ? s.speed * 0.12 : 0)) * dt;
        if (flake.y > GROUND_Y) {
          flake.y = -4;
          flake.x = (flake.x + CANVAS_W + 40) % CANVAS_W;
        }
        if (flake.x < -6) flake.x = CANVAS_W + 4;
        ctx.fillStyle = `rgba(241, 245, 249, ${flake.alpha})`;
        ctx.fillRect(flake.x, flake.y, flake.size, flake.size);
      });

      drawSnowGround(s.scroll);

      if (s.running) {
        s.scroll += s.speed * dt;
        s.vy += 1340 * dt;
        s.y += s.vy * dt;
        if (s.y > GROUND_Y - PENGUIN_SIZE) {
          s.y = GROUND_Y - PENGUIN_SIZE;
          s.vy = 0;
        }

        s.speed = Math.min(420, s.speed + dt * 7);
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const roll = Math.random();
          if (roll < 0.24) {
            // Collectible energy crystal
            s.obstacles.push({
              x: CANVAS_W + 20,
              width: 16,
              height: 16,
              yOffset: 68 + Math.floor(Math.random() * 14),
              kind: 'crystal',
              phase: Math.random() * 6,
            });
          } else if (roll < 0.5) {
            // Jagged snowy boulder
            s.obstacles.push({
              x: CANVAS_W + 20,
              width: 24 + Math.floor(Math.random() * 12),
              height: 22 + Math.floor(Math.random() * 12),
              yOffset: 0,
              kind: 'rock',
              phase: 0,
            });
          } else if (roll < 0.72 && s.score > 25) {
            // Flying frost drone (fly high enough to jump or pass under depending on height)
            s.obstacles.push({
              x: CANVAS_W + 20,
              width: 24,
              height: 14,
              yOffset: 54 + Math.floor(Math.random() * 26),
              kind: 'drone',
              phase: Math.random() * 6,
            });
          } else {
            // Rogue voxel bug
            s.obstacles.push({
              x: CANVAS_W + 20,
              width: 22,
              height: 22 + Math.floor(Math.random() * 6),
              yOffset: 0,
              kind: 'bug',
              phase: Math.random() * 6,
            });
          }
          s.spawnTimer =
            Math.max(0.72, 1.38 - (s.speed - 235) / 360) + Math.random() * 0.42;
        }

        s.score += dt * 10;
        setScore(Math.floor(s.score));

        for (let i = s.obstacles.length - 1; i >= 0; i -= 1) {
          const obs = s.obstacles[i];
          obs.x -= s.speed * dt;
          const oy =
            obs.kind === 'crystal' || obs.kind === 'drone'
              ? GROUND_Y - obs.yOffset
              : GROUND_Y - obs.height;

          const hit =
            PENGUIN_X + 5 < obs.x + obs.width - 2 &&
            PENGUIN_X + PENGUIN_SIZE - 5 > obs.x + 2 &&
            s.y + 4 < oy + obs.height - 2 &&
            s.y + PENGUIN_SIZE - 3 > oy + 2;

          if (hit) {
            if (obs.kind === 'crystal' && !obs.collected) {
              obs.collected = true;
              s.score += 15;
            } else if (obs.kind !== 'crystal') {
              s.running = false;
              const finalScore = Math.floor(s.score);
              setScore(finalScore);
              setBest((prev) => {
                const next = Math.max(prev, finalScore);
                try {
                  window.localStorage.setItem(STORAGE_KEY, String(next));
                } catch {
                  // Ignore storage failures
                }
                return next;
              });
              setPhase('over');
            }
          }

          if (obs.x + obs.width < -24 || obs.collected) {
            s.obstacles.splice(i, 1);
          }
        }
      } else {
        // Gentle idle snowfall movement even before pressing Play
        s.scroll += 24 * dt;
      }

      s.obstacles.forEach((obs) => drawObstacle(obs, s.elapsed));
      drawPenguin(s.y, s.running, s.elapsed);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.code === 'ArrowUp') {
        event.preventDefault();
        if (phase === 'playing') triggerJump();
        else startGame();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, startGame, triggerJump]);

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-display font-semibold text-ink-primary">{title}</span>
        <div className="flex items-center gap-4 font-mono tabular-nums text-ink-secondary">
          <span>
            {scoreLabel}: <strong className="text-brand-teal">{score}</strong>
          </span>
          <span>
            {bestLabel}: <strong className="text-brand-blue">{best}</strong>
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={phase === 'playing' ? triggerJump : startGame}
        className="relative block w-full overflow-hidden rounded-xl border border-line bg-[#0B1324] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal cursor-pointer"
        aria-label={phase === 'playing' ? hint : startLabel}
      >
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="block h-auto w-full"
        />
        {phase !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0A0A0F]/55 px-4 text-center">
            {phase === 'over' && (
              <p className="font-display text-sm font-semibold text-status-error">
                {gameOverLabel}
              </p>
            )}
            <span className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-4 py-2 text-xs font-semibold text-[#0A0A0F]">
              {phase === 'over' ? (
                <RotateCcw className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>{phase === 'over' ? restartLabel : startLabel}</span>
            </span>
          </div>
        )}
      </button>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-ink-secondary">{hint}</p>
        {phase === 'playing' && (
          <Button type="button" variant="secondary" size="sm" onClick={triggerJump}>
            Jump
          </Button>
        )}
      </div>
    </div>
  );
};
