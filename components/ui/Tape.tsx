import { cx, tiltClass, type Tilt } from "@/components/ui/Sticker";

/*
 * Masking-tape strip (task 2.2). Translucent paper with torn ends (clip-path)
 * and a few fibres. Always decorative (aria-hidden).
 *
 * Place inside a `relative` parent:
 *   <Tape position="top" />           centred across the top edge
 *   <Tape position="top-start" />     diagonal over the start corner (right in RTL)
 *   <Tape position="none" className="…" />  position it yourself
 */

export type TapePosition =
  | "none"
  | "top"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end";
export type TapeSize = "sm" | "md" | "lg";

const sizes: Record<TapeSize, string> = {
  sm: "w-8 h-4",
  md: "w-9 h-5",
  lg: "w-10 h-6",
};

/* Corner pieces run across the corner diagonally; the angle is geometry, not a tilt token. */
const positions: Record<TapePosition, string> = {
  none: "",
  top: "absolute inset-x-0 -top-3 mx-auto",
  "top-start": "absolute -top-2 -start-5 rtl:rotate-45 ltr:-rotate-45",
  "top-end": "absolute -top-2 -end-5 rtl:-rotate-45 ltr:rotate-45",
  "bottom-start": "absolute -bottom-2 -start-5 rtl:-rotate-45 ltr:rotate-45",
  "bottom-end": "absolute -bottom-2 -end-5 rtl:rotate-45 ltr:-rotate-45",
};

type TapeProps = {
  position?: TapePosition;
  size?: TapeSize;
  /** Extra tilt for "top" / "none" (corner pieces are already diagonal). */
  tilt?: Tilt;
  className?: string;
};

export function Tape({ position = "top", size = "md", tilt = -1, className }: TapeProps) {
  const corner = position !== "top" && position !== "none";
  return (
    <span
      aria-hidden="true"
      className={cx(
        "pointer-events-none z-raised block",
        sizes[size],
        positions[position],
        !corner && tiltClass(tilt),
        className,
      )}
    >
      <span
        className={cx(
          "block size-full bg-paper-2 opacity-90 mix-blend-multiply",
          // torn, fibrous ends
          "[clip-path:polygon(2%_0,98%_0,100%_14%,97%_27%,99.5%_41%,96.5%_55%,100%_69%,97.5%_84%,99%_100%,1%_100%,3%_87%,0_73%,2.5%_59%,0.5%_45%,3.5%_31%,0_17%)]",
        )}
      >
        {/* crêpe fibres running along the strip */}
        <svg
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
          focusable="false"
          className="block size-full text-kraft"
        >
          <path
            d="M4 5 H 60 M 30 9.5 H 96 M 6 14 H 48 M 58 16.5 H 94"
            stroke="currentColor"
            strokeWidth={0.8}
            vectorEffect="non-scaling-stroke"
            opacity={0.55}
          />
        </svg>
      </span>
    </span>
  );
}
