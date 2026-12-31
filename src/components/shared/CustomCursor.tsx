'use client';

import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion';

export const CustomCursor = () => {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isDesktopWidth = useMediaQuery('(min-width: 1024px)');
  const prefersReducedMotion = useReducedMotionPreference();

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const enabled = isFinePointer && isDesktopWidth && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isInteractive = false;
    let isPressed = false;
    let visible = false;
    let rafId = 0;

    const updateInteractive = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        isInteractive = false;
        return;
      }
      isInteractive = Boolean(
        el.closest('a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]'),
      );
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      visible = true;
      updateInteractive(event.target);
    };

    const handleDown = () => {
      isPressed = true;
    };

    const handleUp = () => {
      isPressed = false;
    };

    const handleLeave = () => {
      visible = false;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        dot.style.opacity = visible ? '1' : '0';
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.7 : 1})`;
      }

      if (ring) {
        const scale = isPressed ? 0.8 : isInteractive ? 1.55 : 1;
        ring.style.opacity = visible ? '1' : '0';
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.style.borderColor = isInteractive
          ? 'rgba(45, 212, 191, 0.95)'
          : 'rgba(113, 179, 255, 0.65)';
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);

    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 rounded-lg border border-brand-blue/70 opacity-0 transition-[border-color,opacity] duration-150 will-change-transform"
      >
        <span className="absolute -left-px -top-px h-1.5 w-1.5 bg-brand-teal" />
        <span className="absolute -right-px -bottom-px h-1.5 w-1.5 bg-brand-violet" />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[101] h-2 w-2 rounded-[2px] bg-brand-teal opacity-0 will-change-transform"
      />
    </>
  );
};
