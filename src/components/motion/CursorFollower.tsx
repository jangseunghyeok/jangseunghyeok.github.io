import { useEffect, useRef } from 'react';

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = dotRef.current;

    if (!isFinePointer || prefersReduced || !el) return;

    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      scale += (targetScale - scale) * 0.18;
      el.style.transform = `translate3d(${cx - 6}px, ${cy - 6}px, 0) scale(${scale})`;
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = '1';
      const interactive = (e.target as Element | null)?.closest('a, button, [data-cursor]');
      targetScale = interactive ? 3.2 : 1;
    };

    const handleLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="no-print pointer-events-none fixed left-0 top-0 z-[70] hidden h-3 w-3 rounded-full bg-blue-600/30 opacity-0 ring-1 ring-blue-500/40 backdrop-blur-[1px] transition-opacity duration-200 md:block dark:bg-blue-400/30 dark:ring-blue-400/50"
    />
  );
}

