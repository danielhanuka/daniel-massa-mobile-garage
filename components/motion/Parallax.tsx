"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useIsMdUp, useReducedMotion } from "./useReducedMotion";
import { parallax } from "./tokens";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /**
   * Layer height, 0–4 (same scale as shadow-lift-*). Higher layers sit
   * "closer" and drift further against the scroll. 0 = no movement.
   */
  height?: 0 | 1 | 2 | 3 | 4;
};

/**
 * Subtle scroll-linked drift (translateY) for one collage layer. Travel is
 * height × --space-4 each way on desktop and much less below `md`. With
 * reduced motion the layer does not move at all.
 */
export function Parallax({ children, className, height = 1 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mdUp = useIsMdUp();
  const travel = reduced ? 0 : height * (mdUp ? parallax.desktop : parallax.mobile);

  const travelValue = useMotionValue(travel);
  useEffect(() => {
    travelValue.set(travel);
  }, [travel, travelValue]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // progress 0 (entering at the bottom) → +travel, 1 (leaving at the top) → -travel
  const y = useTransform(() => (1 - 2 * scrollYProgress.get()) * travelValue.get());

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
