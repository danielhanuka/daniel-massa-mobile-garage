"use client";

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { PhotoFrame, type PhotoCaption } from "@/components/ui/PhotoFrame";
import { LoopWindow } from "@/components/ui/LoopWindow";
import { IndexTab } from "@/components/ui/IndexTab";
import type { GalleryCategory } from "@/lib/content";
import { textureUrl } from "@/lib/media";

/*
 * Gallery wall (task 4.4).
 *
 *  - Filter tabs (aria-pressed toggle buttons) for the categories that have
 *    items; hidden when only one category exists.
 *  - Photos are B&W prints (PhotoFrame). Each print is a button that opens
 *    the lightbox: a native <dialog> (showModal → focus trap, Esc closes),
 *    focus returns to the print that opened it.
 *  - Lightbox keys: ArrowLeft = next, ArrowRight = previous (RTL reading
 *    order), Home / End. Swipe on touch. The print in the lightbox can be
 *    switched to colour (PhotoFrame's own reveal: hover, tap, Enter/Space).
 *  - Loops play inline in a LoopWindow and are not part of the lightbox.
 */

export type GalleryEntry = {
  id: string;
  type: "photo" | "loop";
  /** Colour image / video path under public/. */
  src: string;
  bw?: string | null;
  poster?: string | null;
  category: GalleryCategory;
  alt: string;
  caption: PhotoCaption | string;
  width: number;
  height: number;
};

type FilterId = "all" | GalleryCategory | "loops";

const FILTER_LABELS: Record<Exclude<FilterId, "all">, string> = {
  cars: "רכבים",
  motorcycles: "אופנועים",
  classics: "קלאסיים",
  field: "עבודות בשטח",
  loops: "לופים",
};

const ORDER: Exclude<FilterId, "all">[] = ["cars", "motorcycles", "classics", "field", "loops"];

function matches(item: GalleryEntry, filter: FilterId) {
  if (filter === "all") return true;
  if (filter === "loops") return item.type === "loop";
  return item.type === "photo" && item.category === filter;
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function captionString(caption: GalleryEntry["caption"]): string {
  if (typeof caption === "string") return caption;
  return [caption.model, caption.year, caption.work].filter(Boolean).join(" · ");
}

/* Varied collage placement, repeating every five prints. */
const TILTS = [-1, 2, -2, 1, 0] as const;
const CUTS = [1, 2, 3, 2, 1] as const;
const HOLDERS = ["tape", "corners", "tape", "none", "corners"] as const;
const LIFTS = [2, 3, 1, 2, 3] as const;

function Arrow({ back = false }: { back?: boolean }) {
  // Drawn as →. Forward is ← in RTL, back is → in RTL (mirrored for LTR).
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cx("size-5 shrink-0", back ? "ltr:-scale-x-100" : "rtl:-scale-x-100")}
    >
      <path
        d="M3.5 12.4 C 8 11.6, 14 12.2, 19.5 12 M14.2 6.5 20 12l-5.6 5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const controlBtn =
  "inline-flex min-h-touch items-center gap-2 rounded-paper bg-paper px-4 font-bold text-ink shadow-lift-2 rule transition-transform duration-press ease-press active:translate-y-px";

export function GalleryGrid({ items }: { items: GalleryEntry[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const returnTo = useRef<string | null>(null);
  const pointerStart = useRef<number | null>(null);
  const titleId = useId();

  const available = ORDER.filter((f) => items.some((item) => matches(item, f)));
  const showFilters = available.length > 1;

  const visible = items.filter((item) => matches(item, filter));
  const photos = visible.filter((item) => item.type === "photo");
  const current = openIndex != null ? photos[openIndex] : undefined;

  const open = (id: string) => {
    const index = photos.findIndex((p) => p.id === id);
    if (index < 0) return;
    returnTo.current = id;
    setOpenIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const handleClose = () => {
    const id = returnTo.current;
    setOpenIndex(null);
    if (id) triggerRefs.current.get(id)?.focus();
  };

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((i) => {
        if (i == null || photos.length === 0) return i;
        const next = (i + delta + photos.length) % photos.length;
        returnTo.current = photos[next].id;
        return next;
      });
    },
    [photos],
  );

  // Lock page scroll while the lightbox is open.
  const isOpen = openIndex != null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [isOpen]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    const rtl = document.documentElement.dir !== "ltr";
    if (event.key === "ArrowLeft") step(rtl ? 1 : -1);
    else if (event.key === "ArrowRight") step(rtl ? -1 : 1);
    else if (event.key === "Home") setOpenIndex(0);
    else if (event.key === "End") setOpenIndex(photos.length - 1);
    else return;
    event.preventDefault();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "touch") pointerStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (start == null) return;
    const dx = e.clientX - start;
    // RTL: the next print lies to the left, so dragging rightwards brings it in.
    if (Math.abs(dx) > 48) step(dx > 0 ? 1 : -1);
  };

  return (
    <div className="flex flex-col gap-7">
      {showFilters && (
        <div
          role="group"
          aria-label="סינון לפי סוג"
          className="flex flex-wrap items-end gap-x-2 gap-y-3 rule-b"
        >
          {(["all", ...available] as FilterId[]).map((f) => (
            <IndexTab
              key={f}
              color={f === "all" ? "ink" : f === "loops" ? "signal" : "petrol"}
              active={filter === f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "הכול" : FILTER_LABELS[f]}
            </IndexTab>
          ))}
        </div>
      )}
      {showFilters && (
        <p aria-live="polite" className="sr-only">
          {`מוצגים ${visible.length} פריטים`}
        </p>
      )}

      <ul className="columns-1 gap-7 sm:columns-2 lg:columns-3">
        {visible.map((item, i) => {
          const k = i % 5;
          if (item.type === "loop") {
            return (
              <li key={item.id} className="mb-8 break-inside-avoid pt-3">
                <LoopWindow
                  webm={item.src.endsWith(".webm") ? item.src : null}
                  mp4={item.src.endsWith(".mp4") ? item.src : null}
                  poster={item.poster}
                  label={item.alt}
                  caption={captionString(item.caption) || undefined}
                  shape={k % 2 ? "tv" : "slide"}
                />
              </li>
            );
          }
          const label = [captionString(item.caption), item.alt].filter(Boolean).join(": ");
          return (
            <li key={item.id} className="group/item relative mb-8 break-inside-avoid pt-3">
              <div
                aria-hidden="true"
                className="transition-transform duration-hover ease-paper group-hover/item:-translate-y-1 group-hover/item:rotate-0 motion-reduce:transition-none"
              >
                <PhotoFrame
                  src={item.src}
                  bw={item.bw}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw"
                  caption={item.caption}
                  reveal={false}
                  tilt={TILTS[k]}
                  cut={CUTS[k]}
                  holder={HOLDERS[k]}
                  lift={LIFTS[k]}
                />
              </div>
              <button
                type="button"
                ref={(el) => {
                  if (el) triggerRefs.current.set(item.id, el);
                  else triggerRefs.current.delete(item.id);
                }}
                aria-haspopup="dialog"
                aria-label={`הגדלה · ${label}`}
                onClick={() => open(item.id)}
                className="absolute inset-0 cursor-zoom-in rounded-paper"
              />
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClose}
        onKeyDown={onKeyDown}
        style={{ backgroundImage: textureUrl("paper-album") }}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-ink p-0 text-white transition-opacity duration-enter ease-press backdrop:bg-ink starting:open:opacity-0"
      >
        <div className="flex h-full flex-col gap-4 px-gutter pt-4 pb-5">
          <div className="flex items-center justify-between gap-4">
            <p className="font-label text-sm tracking-label text-white">
              <span className="sr-only">תצלום </span>
              <span dir="ltr">
                {openIndex != null ? openIndex + 1 : 0} / {photos.length}
              </span>
            </p>
            <button type="button" autoFocus onClick={close} className={controlBtn}>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className="size-5 shrink-0"
              >
                <path
                  d="M5 5.5 18.5 19M18.8 5 5.2 18.6"
                  stroke="currentColor"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
              </svg>
              סגור
            </button>
          </div>

          <div
            className="[container-type:size] flex min-h-0 flex-1 items-center justify-center"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {current && (
              <div
                key={current.id}
                className={cx(
                  "transition-[translate,opacity] duration-enter ease-paper starting:opacity-0 motion-safe:starting:translate-y-5",
                  current.height > current.width
                    ? "w-[min(100cqw,75cqh)]"
                    : "w-[min(100cqw,128cqh)]",
                )}
              >
                <PhotoFrame
                  src={current.src}
                  bw={current.bw}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 64rem) 70vw, 100vw"
                  holder="corners"
                  lift={4}
                  cut={2}
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => step(-1)} className={controlBtn}>
              <Arrow back />
              הקודם
            </button>
            {current && (
              <h2
                id={titleId}
                className="min-w-0 flex-1 -rotate-tilt-1 bg-paper px-3 py-2 text-center font-label text-sm leading-tight tracking-label text-ink shadow-lift-2"
              >
                {captionString(current.caption) || current.alt}
              </h2>
            )}
            <button type="button" onClick={() => step(1)} className={controlBtn}>
              הבא
              <Arrow />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
