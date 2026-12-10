import { useId } from "react";
import { getService, present, type Review } from "@/lib/content";
import { PhotoFrame, FrameTape } from "./PhotoFrame";

/*
 * ReviewNote: one real customer review pinned to the board.
 *
 *  note     lined notebook paper with a red margin, held by a push pin
 *  receipt  white receipt paper with a torn zigzag bottom edge
 *  photo    a taped screenshot (review.image) with the text transcribed below
 *
 * Copy template (docs/04-copy-he.md §7):
 *   "[הביקורת]" · [שם פרטי], [יישוב] · [סוג השירות]
 *
 * Only ever render reviews from content/reviews.json. Never sample text.
 */

type Tilt = -2 | -1 | 0 | 1 | 2;

export type ReviewNoteProps = {
  review: Review;
  /** Overrides review.style. */
  variant?: Review["style"];
  /** Collage tilt in token steps (±2 max: notes sit on mobile too). */
  tilt?: Tilt;
  className?: string;
};

const TILT: Record<Tilt, string> = {
  [-2]: "-rotate-tilt-2",
  [-1]: "-rotate-tilt-1",
  0: "",
  1: "rotate-tilt-1",
  2: "rotate-tilt-2",
};

/* Receipt tear: 12 teeth of --space-3 depth (percentages = geometry). */
const ZIGZAG =
  "[clip-path:polygon(0_0,100%_0,100.0%_100%,95.833%_calc(100%_-_var(--space-3)),91.667%_100%,87.5%_calc(100%_-_var(--space-3)),83.333%_100%,79.167%_calc(100%_-_var(--space-3)),75.0%_100%,70.833%_calc(100%_-_var(--space-3)),66.667%_100%,62.5%_calc(100%_-_var(--space-3)),58.333%_100%,54.167%_calc(100%_-_var(--space-3)),50.0%_100%,45.833%_calc(100%_-_var(--space-3)),41.667%_100%,37.5%_calc(100%_-_var(--space-3)),33.333%_100%,29.167%_calc(100%_-_var(--space-3)),25.0%_100%,20.833%_calc(100%_-_var(--space-3)),16.667%_100%,12.5%_calc(100%_-_var(--space-3)),8.333%_100%,4.167%_calc(100%_-_var(--space-3)),0.0%_100%)]";

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** "2026-11" → "11/2026" (null when not a YYYY-MM value). */
function shortDate(value: string): string | null {
  const m = /^(\d{4})-(\d{2})$/.exec(value.trim());
  return m ? `${m[2]}/${m[1]}` : null;
}

const SOURCE_LABEL: Record<Review["source"], string | null> = {
  google: "ביקורת בגוגל",
  whatsapp: "הודעה בוואטסאפ",
  other: null,
};

/** Push pin seen from above: red head, small highlight, shadow falling down. */
function Pin() {
  return (
    <svg
      viewBox="0 0 28 32"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-x-0 -top-3 z-raised mx-auto block h-6 w-5"
    >
      <ellipse cx="15" cy="22" rx="8" ry="4" className="fill-ink" opacity="0.18" />
      <circle cx="14" cy="13" r="10" className="fill-signal" />
      <circle
        cx="14"
        cy="13"
        r="10"
        fill="none"
        className="stroke-ink"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle cx="10.5" cy="9.5" r="3" className="fill-paper" opacity="0.7" />
    </svg>
  );
}

/** Notebook lines that follow the quote's own line height (em units = text size). */
function Lines() {
  const id = `review-lines-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full text-petrol"
    >
      <defs>
        <pattern id={id} width="8" height="1.6em" patternUnits="userSpaceOnUse">
          <rect y="1.42em" width="8" height="1" fill="currentColor" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Attribution({ review, className }: { review: Review; className?: string }) {
  const name = present(review.name);
  const city = present(review.city);
  const service = present(getService(review.service)?.title);
  const who = [name, city].filter(Boolean).join(", ");
  const date = shortDate(review.date);
  const source = SOURCE_LABEL[review.source];
  return (
    <figcaption className={cx("font-label text-xs leading-tight tracking-label", className)}>
      {who && <span className="font-bold">{who}</span>}
      {service && (
        <>
          {who && <span aria-hidden="true"> · </span>}
          <span>{service}</span>
        </>
      )}
      {(source || date) && (
        <span className="mt-1 block text-ink-soft">
          {source}
          {source && date && <span aria-hidden="true"> · </span>}
          {date && <bdi>{date}</bdi>}
        </span>
      )}
    </figcaption>
  );
}

export function ReviewNote({ review, variant, tilt = 0, className }: ReviewNoteProps) {
  const text = present(review.text);
  if (!text) return null;
  const style = variant ?? review.style;

  if (style === "receipt") {
    return (
      <figure className={cx("relative w-full max-w-measure shadow-lift-1", TILT[tilt], className)}>
        <div className={cx("bg-white px-5 pt-5 pb-7 text-ink", ZIGZAG)}>
          <div className="flex items-baseline justify-between gap-3 pb-2 font-label text-xs tracking-label rule-dashed-b">
            <span className="font-bold">קבלה</span>
            {shortDate(review.date) && <bdi>{shortDate(review.date)}</bdi>}
          </div>
          <blockquote className="py-4 font-serif text-lg leading-body">
            <p>{`"${text}"`}</p>
          </blockquote>
          <Attribution review={review} className="pt-3 rule-dashed-t" />
        </div>
      </figure>
    );
  }

  if (style === "photo") {
    const image = present(review.image);
    return (
      <figure className={cx("relative w-full max-w-measure", TILT[tilt], className)}>
        <PhotoFrame
          src={image}
          alt={`צילום מסך של ${SOURCE_LABEL[review.source] ?? "ביקורת"}`}
          placeholderKind="צילום מסך"
          placeholderLabel="הביקורת כפי שנשלחה"
          width={600}
          height={800}
          sizes="(min-width: 48rem) 22rem, 85vw"
          treatment="color"
          reveal={false}
          holder="none"
          lift={2}
          cut={2}
          className="w-4/5"
        />
        <FrameTape className="start-1/4 -top-3 rotate-tilt-2" />
        <div className="relative ms-5 -mt-5 bg-paper px-4 py-3 shadow-lift-2 rule">
          <blockquote className="font-serif text-base leading-body">
            <p>{`"${text}"`}</p>
          </blockquote>
          <Attribution review={review} className="mt-2 text-ink" />
        </div>
      </figure>
    );
  }

  // note
  return (
    <figure className={cx("relative w-full max-w-measure", TILT[tilt], className)}>
      <Pin />
      <div className="relative bg-paper px-5 pt-6 pb-5 text-ink shadow-lift-2">
        {/* red margin line on the inline-start side, like a school notebook in Hebrew */}
        <span aria-hidden="true" className="absolute inset-y-0 start-4 w-px bg-signal opacity-60" />
        <blockquote className="relative ps-4 font-serif text-lg leading-body">
          <Lines />
          <p className="relative">{`"${text}"`}</p>
        </blockquote>
        <Attribution review={review} className="mt-4 ps-4" />
      </div>
    </figure>
  );
}
