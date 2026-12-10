"use client";

import { useEffect, useState, type RefObject } from "react";
import { useIsClientMount } from "./useReducedMotion";

/**
 * Entrance state shared by Unfold and PopUp.
 *
 *  "static"  visible, no animation. Server HTML and anything already on screen
 *            when the page hydrates stay in this state, so content is never
 *            hidden for no-JS visitors or if the observer never fires.
 *  "armed"   hidden, waiting below the fold (set instantly, off screen).
 *  "entered" animating / animated in. Happens once.
 */
export type EnterState = "static" | "armed" | "entered";

export function useEnterState(
  ref: RefObject<Element | null>,
  { amount = 0.2 }: { amount?: number } = {},
): EnterState {
  const clientMount = useIsClientMount();
  const [state, setState] = useState<EnterState>(clientMount ? "armed" : "static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Nothing to wait for: make sure the content shows.
      const id = requestAnimationFrame(() => setState((s) => (s === "armed" ? "entered" : s)));
      return () => cancelAnimationFrame(id);
    }
    let first = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= amount;
        if (first) {
          first = false;
          if (!clientMount) {
            // Hydrated server HTML: only hide what the reader cannot see yet.
            if (entry.isIntersecting) {
              io.disconnect();
              return;
            }
            setState("armed");
            return;
          }
        }
        if (visible) {
          setState("entered");
          io.disconnect();
        }
      },
      { threshold: [0, amount] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, clientMount]);

  return state;
}
