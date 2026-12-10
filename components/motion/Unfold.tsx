"use client";

import { useRef, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { useEnterState } from "./useEnterState";
import { useIsMdUp, useReducedMotion } from "./useReducedMotion";
import { duration, ease, fold, space } from "./tokens";

type UnfoldProps = {
  children: ReactNode;
  className?: string;
  /** Rendered element. Default "div". */
  as?: "div" | "section" | "article";
  /** Share of the element that must be on screen before it unfolds (0–1). Default 0.2. */
  amount?: number;
};

type Mode = "fold" | "slide" | "fade";

/*
 * The armed (hidden) pose per mode. Each state carries its own transition so
 * arming is instant (it happens off screen) and unfolding uses the tokens.
 */
const variants: Variants = {
  armed: (mode: Mode) => {
    const instant = { duration: 0 };
    if (mode === "fade") return { opacity: 0, transition: instant };
    if (mode === "slide") return { opacity: 0, y: space.s6, transition: instant };
    return { opacity: 0, rotateX: fold.angle, transition: instant };
  },
  shown: (mode: Mode) => {
    if (mode === "fade") {
      return { opacity: 1, transition: { duration: duration.reducedEnter, ease: "linear" } };
    }
    if (mode === "slide") {
      return {
        opacity: 1,
        y: 0,
        transition: { duration: duration.enter, ease: ease.paper },
      };
    }
    return {
      opacity: 1,
      rotateX: 0,
      transition: {
        rotateX: { duration: duration.fold, ease: ease.fold },
        opacity: { duration: duration.enter, ease: ease.press },
      },
    };
  },
};

/**
 * A section that unfolds on a hinge along its top edge when it first scrolls
 * into view (3D rotateX). Below `md` it slides up and lifts instead; with
 * reduced motion it only fades. Server HTML is fully visible; only content
 * that is still below the fold after hydration is hidden and then unfolded.
 */
export function Unfold({ children, className, as = "div", amount = 0.2 }: UnfoldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useEnterState(ref, { amount });
  const reduced = useReducedMotion();
  const mdUp = useIsMdUp();
  const mode: Mode = reduced ? "fade" : mdUp ? "fold" : "slide";

  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      className={["origin-top", className].filter(Boolean).join(" ")}
      style={mode === "fold" ? { transformPerspective: fold.perspective } : undefined}
      custom={mode}
      variants={variants}
      initial={false}
      animate={state === "armed" ? "armed" : "shown"}
    >
      {children}
    </Tag>
  );
}
