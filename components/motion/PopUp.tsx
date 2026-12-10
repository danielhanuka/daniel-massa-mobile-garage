"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { useEnterState } from "./useEnterState";
import { useReducedMotion } from "./useReducedMotion";
import { duration, ease, popUp, tilt } from "./tokens";

/*
 * Pop-up book: the section (PopUp) watches the viewport; its layers
 * (PopUpLayer) stand up one after another when it enters, higher layers
 * rising further. Reduced motion: every layer only fades in.
 *
 *   <PopUp className="relative">
 *     <PopUpLayer height={1} order={0}>…sheet…</PopUpLayer>
 *     <PopUpLayer height={3} order={1}>…photo…</PopUpLayer>
 *     <PopUpLayer height={4} order={2}>…sticker…</PopUpLayer>
 *   </PopUp>
 *
 * Layers may be nested anywhere inside PopUp (variants propagate through
 * other motion elements; plain elements in between are fine too).
 */

type LayerCustom = { height: number; order: number; reduced: boolean; lean: 1 | -1 };

const ReducedContext = createContext(false);

const layerVariants: Variants = {
  armed: ({ height, reduced, lean }: LayerCustom) =>
    reduced
      ? { opacity: 0, transition: { duration: 0 } }
      : {
          opacity: 0,
          y: popUp.risePerHeight * (1 + height),
          rotate: lean * tilt.t2,
          scale: popUp.scale,
          transition: { duration: 0 },
        },
  shown: ({ order, reduced }: LayerCustom) =>
    reduced
      ? { opacity: 1, transition: { duration: duration.reducedEnter, ease: "linear" } }
      : {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          transition: {
            delay: duration.stagger * order,
            duration: duration.enter,
            ease: ease.paper,
            opacity: {
              delay: duration.stagger * order,
              duration: duration.hover,
              ease: ease.press,
            },
          },
        },
};

type PopUpProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  /** Share of the section on screen before the layers rise (0–1). Default 0.25. */
  amount?: number;
};

export function PopUp({ children, className, as = "div", amount = 0.25 }: PopUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useEnterState(ref, { amount });
  const reduced = useReducedMotion();
  const Tag = motion[as];

  return (
    <ReducedContext.Provider value={reduced}>
      <Tag
        ref={ref}
        className={className}
        initial={false}
        animate={state === "armed" ? "armed" : "shown"}
      >
        {children}
      </Tag>
    </ReducedContext.Provider>
  );
}

type PopUpLayerProps = {
  children: ReactNode;
  className?: string;
  /** Layer height, 0–4, matching its shadow-lift-*: higher layers rise further. */
  height?: 0 | 1 | 2 | 3 | 4;
  /** Position in the stagger (0 first). Default: same as height. */
  order?: number;
  /** Which way the layer leans while rising. Default alternates with order. */
  lean?: 1 | -1;
};

export function PopUpLayer({ children, className, height = 1, order, lean }: PopUpLayerProps) {
  const reduced = useContext(ReducedContext);
  const o = order ?? height;
  const custom: LayerCustom = {
    height,
    order: o,
    reduced,
    lean: lean ?? (o % 2 === 0 ? -1 : 1),
  };
  return (
    <motion.div className={className} variants={layerVariants} custom={custom}>
      {children}
    </motion.div>
  );
}
