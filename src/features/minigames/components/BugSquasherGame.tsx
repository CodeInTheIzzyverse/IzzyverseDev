'use client';

import { useEffect, useState } from 'react';
import { Bug, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';

export interface BugSquasherGameProps {
  title: string;
  hint: string;
  startLabel: string;
  restartLabel: string;
  scoreLabel: string;
  timeLabel: string;
  bestLabel: string;
  doneLabel: string;
}

const STORAGE_KEY = 'izzyverse_bug_squasher_best';
const GRID_CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const ROUND_SECONDS = 15;

const pickNextCell = (current: number): number => {
  const candidates = GRID_CELLS.filter((cell) => cell !== current);
  return candidates[Math.floor(Math.random() * candidates.length)];
};

export const BugSquasherGame = ({
  title,
  hint,
  startLabel,
  restartLabel,
  scoreLabel,
  timeLabel,
  bestLabel,
  doneLabel,
}: BugSquasherGameProps) => {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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

  useEffect(() => {
    if (phase !== 'playing') return;

    const countdown = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('done');
          setActiveIndex(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = window.setInterval(() => {
      setActiveIndex((prev) => {
        const seed = Math.floor(performance.now());
        const next = seed % GRID_CELLS.length;
        return next === prev ? (next + 1) % GRID_CELLS.length : next;
      });
    }, 760);

    return () => {
      window.clearInterval(countdown);
      window.clearInterval(spawner);
    };
  }, [phase]);

  const persistBest = (candidate: number) => {
    setBest((prev) => {
      if (candidate <= prev) return prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(candidate));
      } catch {
        // Ignore storage failures
      }
      return candidate;
    });
  };

  const startRound = () => {
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setActiveIndex(Math.floor(performance.now()) % GRID_CELLS.length);
    setPhase('playing');
  };

  const squashCell = (idx: number) => {
    if (phase !== 'playing' || idx !== activeIndex) return;
    const nextScore = score + 1;
    setScore(nextScore);
    persistBest(nextScore);
    setActiveIndex(pickNextCell(idx));
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-display font-semibold text-ink-primary">{title}</span>
        <div className="flex items-center gap-3 font-mono tabular-nums text-ink-secondary">
          <span>
            {scoreLabel}: <strong className="text-brand-teal">{score}</strong>
          </span>
          <span>
            {timeLabel}: <strong className="text-status-warning">{timeLeft}s</strong>
          </span>
          <span>
            {bestLabel}: <strong className="text-brand-blue">{best}</strong>
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {GRID_CELLS.map((cell) => {
          const isBug = phase === 'playing' && activeIndex === cell;
          return (
            <button
              key={cell}
              type="button"
              onClick={() => squashCell(cell)}
              aria-label={isBug ? 'Squash bug' : `Tile ${cell + 1}`}
              className={cn(
                'flex h-20 items-center justify-center rounded-xl border transition-all duration-100 active:scale-95 cursor-pointer',
                isBug
                  ? 'border-status-error/70 bg-status-error/20 text-status-error'
                  : 'border-line bg-card text-ink-disabled',
              )}
            >
              {isBug && <Bug className="h-7 w-7" />}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-secondary">
          {phase === 'done' ? doneLabel : hint}
        </p>
        {phase !== 'playing' && (
          <Button type="button" size="sm" onClick={startRound}>
            {phase === 'done' ? (
              <RotateCcw className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span>{phase === 'done' ? restartLabel : startLabel}</span>
          </Button>
        )}
      </div>
    </div>
  );
};
