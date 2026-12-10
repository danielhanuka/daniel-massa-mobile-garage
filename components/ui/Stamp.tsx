import { useId, type ReactNode } from "react";
import { cx, tiltClass, type Tilt } from "@/components/ui/Sticker";

/*
 * Ink stamp (task 2.2): signal red, rectangular or round, pressed unevenly.
 * The uneven ink is an inline SVG filter (turbulence speckle + slight edge
 * wobble; no blur) applied to the whole stamp, text included. Text is real
 * HTML; pass `decorative` when it repeats nearby content.
 *
 *   <Stamp>טופל</Stamp>
 *   <Stamp shape="round" ring="חילוץ דרכים · מוסך נייד">דור 3</Stamp>
 *
 * Signal on --paper / --paper-2 passes AA; do not put a stamp with
 * meaningful text on --kraft.
 */

export type StampShape = "rect" | "round";
export type StampSize = "sm" | "md" | "lg";

type StampProps = {
  children: ReactNode;
  shape?: StampShape;
  size?: StampSize;
  /** Round only: text set around the rim. */
  ring?: string;
  tilt?: Tilt;
  decorative?: boolean;
  className?: string;
};

const rectSizes: Record<StampSize, string> = {
  sm: "px-2 py-1 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-2 text-lg",
};

const roundSizes: Record<StampSize, { box: string; text: string }> = {
  sm: { box: "size-8", text: "text-sm" },
  md: { box: "size-9", text: "text-lg" },
  lg: { box: "size-10", text: "text-xl" },
};

/** The SVG filter that makes ink uneven. Rendered once per stamp (unique id). */
function InkFilter({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0 overflow-hidden">
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        {/* speckled ink: holes where the rubber missed the paper */}
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={7}
          result="grain"
        />
        <feColorMatrix
          in="grain"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -13 0 0 0 8.6"
          result="speckle"
        />
        <feComposite in="SourceGraphic" in2="speckle" operator="in" result="inked" />
        {/* a little wobble on the edges */}
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.05"
          numOctaves={2}
          seed={3}
          result="warp"
        />
        <feDisplacementMap
          in="inked"
          in2="warp"
          scale={2.5}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}

export function Stamp({
  children,
  shape = "rect",
  size = "md",
  ring,
  tilt = -2,
  decorative = false,
  className,
}: StampProps) {
  const id = `stamp-ink-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  // The only inline style: a reference to this stamp's own SVG filter.
  const inkStyle = { filter: `url(#${id})` };

  if (shape === "round") {
    const s = roundSizes[size];
    const ringId = `${id}-ring`;
    return (
      <span
        aria-hidden={decorative || undefined}
        className={cx("relative inline-block shrink-0", s.box, tiltClass(tilt), className)}
      >
        <InkFilter id={id} />
        <span
          style={inkStyle}
          className="relative grid size-full place-items-center text-signal mix-blend-multiply"
        >
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 size-full overflow-visible"
          >
            <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth={4} />
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth={1.5} />
            {ring ? (
              <>
                <path
                  id={ringId}
                  d="M50 50 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0"
                  fill="none"
                />
                <text
                  fill="currentColor"
                  fontSize={9.5}
                  fontWeight={700}
                  letterSpacing={0.6}
                  className="font-label"
                >
                  <textPath href={`#${ringId}`} startOffset="50%" textAnchor="middle">
                    {ring}
                  </textPath>
                </text>
              </>
            ) : (
              <circle
                cx="50"
                cy="50"
                r="33"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeDasharray="2 3"
              />
            )}
          </svg>
          <span
            className={cx(
              "relative max-w-1/2 text-center font-display leading-display font-bold text-balance",
              s.text,
            )}
          >
            {children}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      aria-hidden={decorative || undefined}
      className={cx("relative inline-block shrink-0", tiltClass(tilt), className)}
    >
      <InkFilter id={id} />
      <span
        style={inkStyle}
        className={cx(
          "relative inline-flex items-center rounded-paper font-label font-bold tracking-label text-signal mix-blend-multiply",
          // double frame: thick outer + thin inner
          "border-(length:--space-1) border-solid border-signal p-px",
        )}
      >
        <span
          className={cx(
            "inline-flex items-center rounded-paper border-(length:--radius-paper) border-solid border-signal leading-tight",
            rectSizes[size],
          )}
        >
          {children}
        </span>
      </span>
    </span>
  );
}
