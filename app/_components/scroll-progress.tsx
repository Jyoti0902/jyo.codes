"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[55] h-[2px]">
      <motion.div
        className="scroll-progress h-full origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
