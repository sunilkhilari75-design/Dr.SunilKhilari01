import { useEffect, useRef, useState } from 'react';

export function useCountUpOnVisible(target: number, durationMs = 1100) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCount(target);
      return;
    }

    const element = ref.current;
    if (!element) return;

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            const startTime = performance.now();

            const step = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / durationMs, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.round(target * eased));

              if (progress < 1) {
                rafId = requestAnimationFrame(step);
              }
            };

            rafId = requestAnimationFrame(step);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return { ref, count };
}
