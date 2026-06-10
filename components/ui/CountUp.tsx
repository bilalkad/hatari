"use client";

import * as React from "react";
import { useInView } from "framer-motion";

/**
 * Count-up animation for numbers on first view (reduced-motion safe).
 * Falls back to static number if JS disabled or prefers-reduced-motion.
 */
export function CountUp({
  from = 0,
  to,
  duration = 2000,
  children,
  className,
}: {
  from?: number;
  to: number;
  duration?: number;
  children?: (value: number) => React.ReactNode;
  className?: string;
}) {
  const [count, setCount] = React.useState(from);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });
  const prefersReduced = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  React.useEffect(() => {
    // If reduced motion or out of view, show final value immediately
    if (!inView || prefersReduced) {
      setCount(to);
      return;
    }

    let animationFrame: number;
    let startTime: number | null = null;

    const animate = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(from + (to - from) * progress);
      setCount(value);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [inView, to, from, duration, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {children ? children(count) : count}
    </span>
  );
}
