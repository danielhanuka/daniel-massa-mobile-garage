"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { mediaSrc, present } from "@/lib/content";

/*
 * PhotoFrame: a hand-cut photograph glued into the job binder.
 *
 * - White border with an uneven cut edge (clip-path on the paper layer only,
 *   so the focus ring and the holders are never clipped).
 * - Black-and-white print: CSS grayscale + contrast, a warm paper tint and a
 *   halftone dot screen (SVG pattern).
 * - With a colour image, hover (pointer devices) or the toggle button
 *   (click / tap / Enter / Space) wipes the colour print in from the
 *   inline-start edge (clip-path). Reduced motion: a short cross-fade.
 * - No src yet → a labelled kraft placeholder of the same size. Never a
 *   stock photo.
 */

export type PhotoCaption = { model?: string | null; year?: string | null; work?: string | null };

type Tilt = -3 | -2 | -1 | 0 | 1 | 2 | 3;

export type PhotoFrameProps = {
  /** Colour image, path under public/ ("media/photos-color/car-01.jpg"). Missing → placeholder. */
  src?: string | null;
  /** Optional dedicated black-and-white image. Without it the B&W print is the CSS-filtered `src`. */
  bw?: string | null;
  /** What the photo shows (Hebrew). Required whenever there is an image. */
  alt: string;
  /** Intrinsic size: sets the aspect ratio for the image and for the placeholder. */
  width: number;
  height: number;
  /** next/image sizes. Default fits the collage columns. */
  sizes?: string;
  /** Label slip under the photo: model · year · work. Placeholder values ("[למלא…") are skipped. */
  caption?: PhotoCaption | string;
  /** Placeholder label, "תצלום: …". Defaults to alt. */
  placeholderLabel?: string;
  /** Placeholder kind word before the label. Default "תצלום". */
  placeholderKind?: string;
  /** How the photo is held to the page. Default "tape". */
  holder?: "tape" | "corners" | "none";
  /** Collage tilt in token steps. ±3 is desktop only (2 below lg). */
  tilt?: Tilt;
  /** Sheet height (shadow-lift-*). Default 2. */
  lift?: 1 | 2 | 3 | 4;
  /** Which hand-cut outline (vary it between neighbours). Default 1. */
  cut?: 1 | 2 | 3;
  /** Print treatment when not revealing. "color" shows the colour print only. Default "bw". */
  treatment?: "bw" | "color";
  /** Allow the colour reveal when a colour image exists. Default true. */
  reveal?: boolean;
  /** Start revealed (colour). Default false. */
  defaultRevealed?: boolean;
  /** Preload (the one above-the-fold cover photo only). */
  preload?: boolean;
  className?: string;
};

const TILT: Record<Tilt, string> = {
  [-3]: "-rotate-tilt-2 lg:-rotate-tilt-3",
  [-2]: "-rotate-tilt-2",
  [-1]: "-rotate-tilt-1",
  0: "",
  1: "rotate-tilt-1",
  2: "rotate-tilt-2",
  3: "rotate-tilt-2 lg:rotate-tilt-3",
};

const LIFT = {
  1: "shadow-lift-1",
  2: "shadow-lift-2",
  3: "shadow-lift-3",
  4: "shadow-lift-4",
} as const;

/* Hand-cut outlines: points wander up to ~1% inside the box (geometry, not a token). */
const CUT = {
  1: "[clip-path:polygon(0.6%_1.1%,22%_0.2%,47%_0.9%,71%_0%,99.2%_0.7%,100%_24%,99.4%_52%,100%_78%,99.5%_99.3%,74%_100%,51%_99.2%,26%_100%,0.3%_99.6%,0.8%_73%,0%_49%,0.7%_21%)]",
  2: "[clip-path:polygon(0%_0.4%,31%_1%,58%_0%,83%_0.8%,100%_0%,99.3%_31%,100%_63%,99.6%_100%,68%_99.4%,39%_100%,12%_99.3%,0.5%_100%,0%_67%,0.8%_35%)]",
  3: "[clip-path:polygon(1%_0%,40%_0.7%,66%_0.1%,100%_1%,99.4%_20%,100%_46%,99.2%_70%,100%_99%,80%_99.6%,55%_100%,30%_99.2%,0%_100%,0.6%_80%,0%_55%,0.9%_28%)]",
} as const;

/* Colour wipe from the inline-start (right) edge with a slanted cut. */
const WIPE_HIDDEN = "motion-safe:[clip-path:polygon(100%_0,100%_0,100%_100%,120%_100%)]";
const WIPE_SHOWN = "motion-safe:[clip-path:polygon(-20%_0,100%_0,100%_100%,0%_100%)]";
const WIPE_HOVER =
  "motion-safe:group-hover/photo:[clip-path:polygon(-20%_0,100%_0,100%_100%,0%_100%)]";

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

function captionText(caption: PhotoFrameProps["caption"]): ReactNode[] | null {
  if (!caption) return null;
  if (typeof caption === "string") {
    const c = present(caption);
    return c ? [c] : null;
  }
  const parts = [present(caption.model), present(caption.year), present(caption.work)];
  const out: ReactNode[] = [];
  parts.forEach((p, i) => {
    if (!p) return;
    // Model names and years are often Latin/digits: isolate their direction.
    out.push(i < 2 ? <bdi key={i}>{p}</bdi> : <span key={i}>{p}</span>);
  });
  return out.length ? out : null;
}

/** Masking tape strip with torn ends. Peels up a little on hover. */
export function FrameTape({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "pointer-events-none absolute z-raised block h-5 w-9 origin-bottom bg-paper-2/80 shadow-lift-1",
        "[clip-path:polygon(3%_0,97%_0,100%_16%,96%_33%,100%_52%,96%_70%,100%_88%,97%_100%,3%_100%,0_86%,4%_68%,0_50%,4%_32%,0_14%)]",
        "transition-transform duration-hover ease-paper",
        className,
      )}
    />
  );
}

/** Black paper photo corners. Positioned with logical sides, drawn for RTL and LTR. */
function AlbumCorners() {
  const base = "pointer-events-none absolute z-raised size-5 text-ink";
  const corner = (
    <svg viewBox="0 0 20 20" className="block size-full" aria-hidden="true" focusable="false">
      <path d="M0 0 H20 L0 20 Z" fill="currentColor" />
      <path d="M2 2 H14 L2 14 Z" fill="currentColor" opacity="0.65" />
    </svg>
  );
  return (
    <>
      <span aria-hidden="true" className={cx(base, "-start-1 -top-1 rtl:-scale-x-100")}>
        {corner}
      </span>
      <span aria-hidden="true" className={cx(base, "-end-1 -top-1 ltr:-scale-x-100")}>
        {corner}
      </span>
      <span
        aria-hidden="true"
        className={cx(base, "-start-1 -bottom-1 -scale-y-100 rtl:-scale-x-100")}
      >
        {corner}
      </span>
      <span
        aria-hidden="true"
        className={cx(base, "-end-1 -bottom-1 -scale-y-100 ltr:-scale-x-100")}
      >
        {corner}
      </span>
    </>
  );
}

/** Halftone print screen: fine ink dots at 45°, multiplied over the B&W print. */
function Halftone({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full text-ink opacity-25 mix-blend-multiply"
    >
      <defs>
        <pattern
          id={id}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <circle cx="2" cy="2" r="1.05" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Kraft sheet with a dashed cut line, standing in for a photo that does not exist yet. */
export function PaperPlaceholder({
  width,
  height,
  label,
  kind = "תצלום",
}: {
  width: number;
  height: number;
  label: string;
  kind?: string;
}) {
  return (
    <div className="relative bg-kraft">
      {/* Sizer: keeps the photo's aspect ratio without inline styles. */}
      <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true" />
      <div className="absolute inset-2 border-ink/50 rule-dashed" aria-hidden="true" />
      {/* scissors on the cut line */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="absolute end-5 top-1 size-5 bg-kraft text-ink"
      >
        <circle cx="6" cy="6" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8.5 7.5 20 17M8.5 16.5 20 7" stroke="currentColor" strokeWidth="2" />
      </svg>
      <p className="absolute inset-x-5 top-1/2 mx-auto w-fit max-w-full -translate-y-1/2 -rotate-tilt-1 bg-paper px-3 py-1 text-center font-label text-xs leading-tight tracking-label text-ink shadow-lift-1">
        {kind}: {label}
      </p>
    </div>
  );
}

export function PhotoFrame({
  src,
  bw,
  alt,
  width,
  height,
  sizes = "(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 90vw",
  caption,
  placeholderLabel,
  placeholderKind = "תצלום",
  holder = "tape",
  tilt = 0,
  lift = 2,
  cut = 1,
  treatment = "bw",
  reveal = true,
  defaultRevealed = false,
  preload = false,
  className,
}: PhotoFrameProps) {
  const rawId = useId();
  const patternId = `halftone-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [revealed, setRevealed] = useState(defaultRevealed);

  const colour = present(src);
  const bwOnly = present(bw);
  const base = colour ?? bwOnly;
  const canReveal = Boolean(colour) && reveal && treatment === "bw";
  const showColourOnly = Boolean(colour) && treatment === "color";
  const captionParts = captionText(caption);

  const imgProps = (path: string) => ({
    src: mediaSrc(path),
    sizes,
    preload,
    unoptimized: path.endsWith(".svg"),
  });

  const bwClass = bwOnly && !colour ? "" : "grayscale contrast-125 brightness-105";

  let photo: ReactNode;
  if (!base) {
    photo = (
      <PaperPlaceholder
        width={width}
        height={height}
        label={placeholderLabel ?? alt}
        kind={placeholderKind}
      />
    );
  } else if (showColourOnly) {
    photo = (
      <Image
        {...imgProps(colour!)}
        alt={alt}
        width={width}
        height={height}
        className="block h-auto w-full"
      />
    );
  } else {
    const bwPath = bwOnly ?? colour!;
    const printLayers = (
      <>
        <Image
          {...imgProps(bwPath)}
          alt={canReveal ? "" : alt}
          width={width}
          height={height}
          className={cx("block h-auto w-full", bwOnly ? "contrast-125" : bwClass)}
        />
        {/* warm paper tint + halftone screen = old newspaper print */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-paper-2 opacity-40 mix-blend-multiply"
        />
        <Halftone id={patternId} />
      </>
    );

    photo = canReveal ? (
      <button
        type="button"
        aria-pressed={revealed}
        aria-label={`הצגה בצבע: ${alt}`}
        onClick={() => setRevealed((r) => !r)}
        className="relative block w-full cursor-pointer touch-manipulation"
      >
        {printLayers}
        <Image
          {...imgProps(colour!)}
          alt=""
          fill
          className={cx(
            "object-cover",
            revealed ? WIPE_SHOWN : WIPE_HIDDEN,
            !revealed && WIPE_HOVER,
            "motion-safe:transition-[clip-path] motion-safe:duration-fold motion-safe:ease-fold",
            revealed
              ? "motion-reduce:opacity-100"
              : "motion-reduce:opacity-0 motion-reduce:group-hover/photo:opacity-100",
            "motion-reduce:transition-opacity motion-reduce:duration-enter",
          )}
        />
        {/* "colour" sticker: shows the photo can be switched */}
        <span
          aria-hidden="true"
          className="absolute end-2 bottom-2 inline-flex items-center gap-1 rounded-sticker bg-paper px-3 py-1 font-label text-xs font-bold text-ink shadow-lift-2"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true" focusable="false">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path
              d={
                revealed
                  ? "M8 1.5a6.5 6.5 0 0 1 0 13a6.5 6.5 0 0 1 0-13Z"
                  : "M8 1.5a6.5 6.5 0 0 1 0 13Z"
              }
              className={revealed ? "fill-signal" : "fill-current"}
            />
          </svg>
          {revealed ? "שחור-לבן" : "צבע"}
        </span>
      </button>
    ) : (
      <div className="relative">{printLayers}</div>
    );
  }

  return (
    <figure className={cx("group/photo relative", TILT[tilt], className)}>
      <div className={cx("relative", LIFT[lift])}>
        {/* the white print paper, hand-cut */}
        <span aria-hidden="true" className={cx("absolute inset-0 bg-white", CUT[cut])} />
        <div className="relative p-2">{photo}</div>
        {holder === "tape" && (
          <FrameTape className="inset-x-0 -top-3 mx-auto -rotate-tilt-2 group-hover/photo:-translate-y-1 group-hover/photo:-rotate-tilt-3" />
        )}
        {holder === "corners" && <AlbumCorners />}
      </div>
      {captionParts && (
        <figcaption className="relative z-raised ms-4 -mt-2 w-fit max-w-full rotate-tilt-1 bg-paper px-3 py-1 font-label text-xs leading-tight tracking-label text-ink shadow-lift-1 rule-b">
          {captionParts.map((p, i) => (
            <span key={i}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              {p}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
