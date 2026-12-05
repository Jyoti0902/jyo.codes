"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts from zero to `value` the first time the number reaches the viewport.
 * The final value is always present for assistive tech (and crawlers), while
 * the animated digits stay decorative.
 */
export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  unit = "",
  duration = 1.1,
  className = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  unit?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value, duration]);

  const shown = reduceMotion ? value : display;

  return (
    <span ref={ref} className={className}>
      <span aria-hidden suppressHydrationWarning>
        {shown.toFixed(decimals)}
        {suffix}
        {unit ? (
          <span className="ml-1 text-[0.5em] font-medium tracking-normal text-muted">
            {unit}
          </span>
        ) : null}
      </span>
      <span className="sr-only">
        {value.toFixed(decimals)}
        {suffix}
        {unit ? ` ${unit}` : ""}
      </span>
    </span>
  );
}
