/*
 * Motion tokens for the `motion` package (JS animations).
 *
 * `motion` needs numbers (seconds, cubic-bezier arrays, pixels), not CSS
 * variables, so this file mirrors design/tokens.css. Keep it in sync by hand:
 *
 *   design/tokens.css           here
 *   --ease-paper                ease.paper
 *   --ease-press                ease.press
 *   --ease-fold                 ease.fold
 *   --dur-press / hover /       duration.press / hover / enter / fold   (ms → s)
 *     enter / fold
 *   --stagger                   duration.stagger
 *   --dur-enter (reduced: 160ms) duration.reducedEnter  (the opacity-only fade)
 *   --tilt-1 / --tilt-2         tilt.t1 / tilt.t2      (deg)
 *   --space-2 / 4 / 6           space.s2 / s4 / s6     (rem → px at 16px root)
 *
 * CSS transitions should keep using the Tailwind utilities (duration-fold,
 * ease-paper …): those read the variables directly and collapse under
 * prefers-reduced-motion by themselves.
 */

type Bezier = [number, number, number, number];

export const ease = {
  /** --ease-paper: crisp, slight spring. Entrances. */
  paper: [0.2, 0.9, 0.25, 1.15] as Bezier,
  /** --ease-press: presses and small state changes. */
  press: [0.3, 0, 0.2, 1] as Bezier,
  /** --ease-fold: page folds and hinges. */
  fold: [0.4, 0, 0.1, 1] as Bezier,
} as const;

/** Seconds. */
export const duration = {
  press: 0.12, // --dur-press
  hover: 0.24, // --dur-hover
  enter: 0.48, // --dur-enter
  fold: 0.72, // --dur-fold
  stagger: 0.07, // --stagger
  reducedEnter: 0.16, // --dur-enter under prefers-reduced-motion
} as const;

/** Degrees. */
export const tilt = {
  t1: 1, // --tilt-1
  t2: 2, // --tilt-2
} as const;

/** Pixels (root font-size 16px). */
export const space = {
  s2: 8, // --space-2
  s4: 16, // --space-4
  s6: 32, // --space-6
} as const;

/** Media queries matching the Tailwind breakpoints in globals.css. */
export const media = {
  md: "(min-width: 48rem)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

/*
 * Motion-only constants with no CSS token (geometry of the fold). If these
 * ever need to be shared with CSS, promote them to design/tokens.css.
 */
export const fold = {
  /** Starting angle of the hinge, degrees (page lies almost flat, folded back). */
  angle: -72,
  /** Perspective distance for the 3D fold, px. */
  perspective: 1400,
} as const;

/** PopUp layers: how a layer rises as its section enters. */
export const popUp = {
  /** Extra rise per unit of layer height, px (= --space-4). */
  risePerHeight: space.s4,
  /** Starting scale: the layer is a little "behind" the page. */
  scale: 0.94,
} as const;

/** Parallax travel per unit of layer height, px, each way. */
export const parallax = {
  desktop: space.s4, // --space-4
  mobile: space.s2 / 2, // half of --space-2 (= --space-1)
} as const;
