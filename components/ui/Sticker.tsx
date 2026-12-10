import type { ReactNode } from "react";

/*
 * Round paper sticker (task 2.2). Flat colour, a printed dashed ring, a die-cut
 * white edge and a small lift. Never volt: yellow belongs to the primary
 * action only.
 *
 *   <Sticker color="mint" tilt={-2}>נולדתי במוסך</Sticker>
 *
 * Text is real HTML. Pass `decorative` when the words repeat nearby content
 * (hidden from assistive tech).
 */

export type Tilt = -3 | -2 | -1 | 0 | 1 | 2 | 3;

/** Rotation classes from the tilt tokens. ±3 is desktop only (±2 on mobile). */
export function tiltClass(tilt: Tilt | undefined): string {
  switch (tilt) {
    case 1:
      return "rotate-tilt-1";
    case 2:
      return "rotate-tilt-2";
    case 3:
      return "rotate-tilt-2 lg:rotate-tilt-3";
    case -1:
      return "-rotate-tilt-1";
    case -2:
      return "-rotate-tilt-2";
    case -3:
      return "-rotate-tilt-2 lg:-rotate-tilt-3";
    default:
      return "";
  }
}

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type StickerColor = "mint" | "signal" | "petrol" | "paper";
export type StickerSize = "sm" | "md" | "lg";

const colors: Record<StickerColor, string> = {
  mint: "bg-mint text-ink",
  signal: "bg-signal text-white",
  petrol: "bg-petrol text-white",
  paper: "bg-paper text-ink",
};

const sizes: Record<StickerSize, { box: string; text: string }> = {
  sm: { box: "size-8 p-2", text: "text-lg" },
  md: { box: "size-9 p-3", text: "text-xl" },
  lg: { box: "size-10 p-4", text: "text-2xl" },
};

type StickerProps = {
  children?: ReactNode;
  color?: StickerColor;
  size?: StickerSize;
  tilt?: Tilt;
  /** Hide from assistive tech (purely decorative or duplicated text). */
  decorative?: boolean;
  className?: string;
};

export function Sticker({
  children,
  color = "mint",
  size = "md",
  tilt = 0,
  decorative = false,
  className,
}: StickerProps) {
  const s = sizes[size];
  return (
    <span
      aria-hidden={decorative || undefined}
      className={cx(
        "relative inline-grid shrink-0 place-items-center rounded-sticker text-center shadow-lift-2",
        // die-cut edge: the white margin a sticker sheet leaves around the print
        "outline-(length:--space-1) outline-white outline-solid",
        colors[color],
        s.box,
        tiltClass(tilt),
        className,
      )}
    >
      {/* printed ring, a little off-register like cheap sticker printing */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-1 opacity-70">
      <svg viewBox="0 0 100 100" focusable="false" className="size-full overflow-visible">
        <circle
          cx="50.6"
          cy="49.4"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeDasharray="5 3.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      </span>
      {children != null && (
        <span
          className={cx(
            "relative font-display leading-display font-bold text-balance",
            s.text,
          )}
        >
          {children}
        </span>
      )}
    </span>
  );
}
