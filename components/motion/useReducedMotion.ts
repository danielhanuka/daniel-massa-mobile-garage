"use client";

import { useState, useSyncExternalStore } from "react";
import { media } from "./tokens";

/**
 * Live `matchMedia` subscription. Returns `serverValue` during SSR and
 * hydration, then the real value (no hydration mismatch).
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/**
 * True when the user asked for reduced motion (OS setting). Use it to swap
 * folds, pop-ups and parallax for an opacity-only fade, and to keep loops on
 * their poster.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery(media.reducedMotion);
}

/** True at the `md` breakpoint and up (48rem). False during SSR. */
export function useIsMdUp(): boolean {
  return useMediaQuery(media.md);
}

const noopSubscribe = () => () => {};

/**
 * False for a component that was server-rendered and is being hydrated, true
 * for one that first mounted on the client (client navigation, remount).
 * Fixed for the component's lifetime. Lets entrance effects keep
 * server-rendered content visible and only start hidden when JavaScript is
 * certainly running.
 */
export function useIsClientMount(): boolean {
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [firstValue] = useState(isClient);
  return firstValue;
}
