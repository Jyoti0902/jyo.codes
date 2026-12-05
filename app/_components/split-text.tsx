"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Word-by-word line reveal. Each word rises out of its own mask, which keeps
 * the animation crisp at display sizes without moving the surrounding layout.
 */
export function SplitText({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className={`inline-block ${wordClassName}`}
              initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.72,
                      delay: delay + index * stagger,
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
