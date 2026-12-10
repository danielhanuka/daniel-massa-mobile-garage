"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { mediaSrc, present } from "@/lib/content";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { PaperPlaceholder } from "./PhotoFrame";

/*
 * LoopWindow: a short silent loop seen through a die-cut window in a card
 * mount (photo slide or old TV).
 *
 * - <video muted loop playsinline preload="none" poster> with WebM + MP4.
 *   Sources are attached and playback starts only while the window is on
 *   screen (IntersectionObserver); it pauses when it leaves.
 * - prefers-reduced-motion or Save-Data: poster only, with a "נגן סרטון"
 *   button. Nothing downloads until it is pressed.
 * - A pause/play toggle on the mount is always there (WCAG 2.2.2).
 * - No sources → kraft placeholder; poster without sources → still image.
 * - Never put one on the first screen (docs/06-tech-spec.md).
 */

export type LoopWindowProps = {
  /** Paths under public/ ("media/loops/jumpstart.webm"). */
  webm?: string | null;
  mp4?: string | null;
  /** Poster JPG path under public/. */
  poster?: string | null;
  /** What the loop shows (Hebrew), e.g. "חיבור כבלים והרכב מתניע". Names the video and the controls. */
  label: string;
  /** Intrinsic video size (aspect ratio). Default 720×540 (4:3). */
  width?: number;
  height?: number;
  /** Mount shape: a photo slide mount or an old TV set. Default "slide". */
  shape?: "slide" | "tv";
  /** Small typed label printed on the mount, e.g. "לופ 01 · התנעה". */
  mountLabel?: string;
  /** Visible caption under the mount. */
  caption?: ReactNode;
  className?: string;
};

/* Window shapes (geometry, not tokens): chamfered slide window, bulging CRT screen. */
const WINDOW = {
  slide: "[clip-path:polygon(3%_0,97%_0,100%_4%,100%_96%,97%_100%,3%_100%,0_96%,0_4%)]",
  tv: "[clip-path:polygon(8%_1.5%,30%_0.4%,50%_0%,70%_0.4%,92%_1.5%,97.5%_4%,99.4%_12%,100%_30%,100%_70%,99.4%_88%,97.5%_96%,92%_98.5%,70%_99.6%,50%_100%,30%_99.6%,8%_98.5%,2.5%_96%,0.6%_88%,0%_70%,0%_30%,0.6%_12%,2.5%_4%)]",
} as const;

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

function prefersSaveData(): boolean {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData);
}

function PlayPauseIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true" focusable="false">
      {playing ? (
        <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" fill="currentColor" />
      ) : (
        // play triangle points with the reading direction's "forward" in video players (right)
        <path d="M5 3l12 7-12 7z" fill="currentColor" />
      )}
    </svg>
  );
}

export function LoopWindow({
  webm,
  mp4,
  poster,
  label,
  width = 720,
  height = 540,
  shape = "slide",
  mountLabel,
  caption,
  className,
}: LoopWindowProps) {
  const webmSrc = present(webm);
  const mp4Src = present(mp4);
  const posterSrc = present(poster);
  const hasVideo = Boolean(webmSrc || mp4Src);

  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [saveData, setSaveData] = useState(false);
  /** Sources attached (the browser may download). */
  const [loaded, setLoaded] = useState(false);
  /** null = automatic; true/false = the visitor's own choice (wins). */
  const [userWantsPlay, setUserWantsPlay] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  /** The browser refused to start playback by itself. */
  const [blocked, setBlocked] = useState(false);
  const didLoad = useRef(false);

  const autoAllowed = !reduced && !saveData;
  const wantPlay = inView && (userWantsPlay ?? autoAllowed);

  useEffect(() => {
    const id = requestAnimationFrame(() => setSaveData(prefersSaveData()));
    return () => cancelAnimationFrame(id);
  }, []);

  // Watch the window.
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasVideo || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasVideo]);

  // Attach sources the first time playing is wanted (async: never setState synchronously here).
  useEffect(() => {
    if (!wantPlay || loaded) return;
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, [wantPlay, loaded]);

  // Play / pause the element.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !loaded) return;
    if (wantPlay) {
      if (!didLoad.current) {
        didLoad.current = true;
        v.load(); // pick up the <source> children that were just attached
      }
      v.play().catch(() => {
        // Autoplay refused (power saving, policy): fall back to the play button.
        setBlocked(true);
        setUserWantsPlay(false);
      });
    } else {
      v.pause();
    }
  }, [wantPlay, loaded]);

  const toggle = () => {
    setBlocked(false);
    setUserWantsPlay(!(playing || wantPlay));
  };
  const showBigPlay =
    !playing && userWantsPlay !== true && ((!autoAllowed && userWantsPlay === null) || blocked);

  const mount = shape === "tv" ? "bg-ink text-white" : "bg-paper-2 text-ink";

  let windowContent: ReactNode;
  if (!hasVideo && !posterSrc) {
    windowContent = <PaperPlaceholder width={width} height={height} label={label} kind="לופ" />;
  } else if (!hasVideo && posterSrc) {
    windowContent = (
      <Image
        src={mediaSrc(posterSrc)}
        alt={label}
        width={width}
        height={height}
        sizes="(min-width: 48rem) 40vw, 90vw"
        className="block h-auto w-full"
      />
    );
  } else {
    windowContent = (
      <>
        {/* Sizer keeps the box stable before the video has metadata. */}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full bg-kraft"
          aria-hidden="true"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          autoPlay={loaded && wantPlay}
          poster={posterSrc ? mediaSrc(posterSrc) : undefined}
          aria-label={`סרטון קצר: ${label}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {loaded && webmSrc && <source src={mediaSrc(webmSrc)} type="video/webm" />}
          {loaded && mp4Src && <source src={mediaSrc(mp4Src)} type="video/mp4" />}
        </video>
        {/* Big "play" on the poster when loops do not start by themselves. */}
        {showBigPlay && (
          <button
            type="button"
            onClick={() => {
              setBlocked(false);
              setUserWantsPlay(true);
            }}
            className="absolute inset-0 m-auto inline-flex h-fit min-h-touch w-fit items-center gap-2 rounded-sticker bg-paper px-5 py-2 font-label text-sm font-bold text-ink shadow-lift-3 rule"
          >
            <PlayPauseIcon playing={false} />
            נגן סרטון
            <span className="sr-only">: {label}</span>
          </button>
        )}
      </>
    );
  }

  return (
    <figure className={cx("relative", className)}>
      <div
        ref={ref}
        className={cx(
          "relative p-4 pb-2 shadow-lift-2",
          mount,
          shape === "tv" ? "rounded-paper" : "",
        )}
      >
        {/* die-cut window: the mount's cut edge throws a thin shadow on the picture (light from above) */}
        <div className={cx("relative overflow-hidden", WINDOW[shape])}>
          {windowContent}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-ink/25"
          />
        </div>

        {/* mount strip: typed label + controls, on paper, never over the picture */}
        <div className="flex min-h-touch items-center justify-between gap-3 pt-2">
          <span
            className={cx(
              "font-label text-xs tracking-label",
              shape === "tv" ? "text-white" : "text-ink-soft",
            )}
          >
            {mountLabel ?? label}
          </span>
          {hasVideo && (
            <button
              type="button"
              onClick={toggle}
              className={cx(
                "inline-flex size-touch shrink-0 items-center justify-center rounded-sticker rule",
                shape === "tv" ? "border-white bg-ink text-white" : "bg-paper text-ink",
              )}
            >
              <PlayPauseIcon playing={playing || wantPlay} />
              <span className="sr-only">
                {playing || wantPlay ? "השהיית סרטון" : "נגן סרטון"}: {label}
              </span>
            </button>
          )}
          {shape === "tv" && !hasVideo && (
            // TV knobs, decorative
            <span aria-hidden="true" className="flex gap-2">
              <span className="size-4 rounded-sticker bg-paper-2" />
              <span className="size-4 rounded-sticker bg-kraft" />
            </span>
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 font-label text-xs leading-tight tracking-label text-ink-soft">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
