import Image from "next/image";
import { present, site } from "@/lib/content";
import { decor, photos } from "@/lib/media";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

/*
 * 1 · The cover (task 3.1). The binder's front sheet: file label, the page's
 * h1 in huge Karantina, one sentence, the yellow call sticker (the ONE volt
 * thing on screen), a WhatsApp text link and the trust line.
 * Visual: a cut-out B&W mood photo held by tape, with the round
 * "third generation" sticker lettered in HTML/SVG on top of the artwork.
 * On mobile the photo comes after the button. No video. The headline is the
 * LCP element, so the photo is not preloaded.
 */

const HERO_ALT =
  "מכונאי בסרבל רכון מעל מנוע פתוח של רכב בשולי כביש, ומאחוריו טנדר פתוח ומשולש אזהרה";

/** The supplied sticker artwork with its mint ring lettered on top (text on curved paths). */
function ThirdGenerationSticker({ className }: { className?: string }) {
  const art = decor["sticker-third-generation"];
  return (
    <div className={["relative", className].filter(Boolean).join(" ")}>
      <Image
        src={art.src}
        width={art.width}
        height={art.height}
        alt=""
        sizes="(min-width: 64rem) 12rem, 8rem"
        className="block h-auto w-full"
      />
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 size-full overflow-visible"
      >
        <defs>
          {/* upper arc, clockwise: glyphs stand outward */}
          <path id="cover-sticker-top" d="M 22.5 50 A 27.5 27.5 0 0 1 77.5 50" />
          {/* lower arc, left → right through the bottom: glyphs stand inward */}
          <path id="cover-sticker-bottom" d="M 13.5 50 A 36.5 36.5 0 0 0 86.5 50" />
        </defs>
        <text className="fill-ink font-display font-bold" fontSize="11" textAnchor="middle">
          <textPath href="#cover-sticker-top" startOffset="50%">
            דור שלישי
          </textPath>
        </text>
        <text className="fill-ink font-label font-bold" fontSize="6.2" textAnchor="middle">
          <textPath href="#cover-sticker-bottom" startOffset="50%">
            נולדתי במוסך
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export function Cover() {
  const trustLine = present(site.ownerTitle);

  return (
    <section id="cover" aria-labelledby="cover-title" className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-content gap-8 px-gutter pt-6 pb-9 md:pt-8 lg:grid-cols-12 lg:items-center lg:gap-7 lg:pb-10">
        {/* ---- the words (first in source order: first on mobile) ---- */}
        <div className="relative z-raised flex min-w-0 flex-col items-start gap-5 lg:col-span-7">
          <p className="flex items-center gap-3 font-label text-xs font-bold tracking-label text-ink">
            <span className="bg-kraft px-3 py-1 rule">חילוץ דרכים · מוסך נייד · מצברים</span>
          </p>

          <h1
            id="cover-title"
            className="font-display text-hero leading-display font-bold text-ink"
          >
            <span className="block">נתקעת?</span>{" "}
            <span className="block ps-7 text-signal md:ps-9">אני בדרך.</span>
          </h1>

          <p className="max-w-measure text-lg leading-body text-ink">
            מצבר, פנצ&apos;ר, תקלת חשמל או תדלוק שגוי. מגיע אליך עם כל הציוד ומטפל במקום.
          </p>

          <div className="flex w-full flex-col items-start gap-3 pt-2">
            <CallButton source="hero" size="lg" showNumber />
            <WhatsAppButton source="hero" variant="text" label="או שלח וואטסאפ עם מיקום" />
          </div>

          {trustLine && (
            <p className="max-w-measure pt-3 font-label text-xs leading-body tracking-label text-ink-soft rule-dashed-t">
              {trustLine}
            </p>
          )}
        </div>

        {/* ---- the photo, taped on, with the sticker over its corner ---- */}
        <div className="relative mx-auto w-5/6 max-w-measure sm:w-2/3 lg:col-span-5 lg:w-full">
          <PhotoFrame
            src={photos["hero-work"].src}
            width={photos["hero-work"].width}
            height={photos["hero-work"].height}
            alt={HERO_ALT}
            sizes="(min-width: 64rem) 30rem, (min-width: 40rem) 66vw, 84vw"
            tilt={2}
            lift={3}
            cut={2}
          />
          <ThirdGenerationSticker className="absolute -end-4 -bottom-6 z-raised w-2/5 -rotate-tilt-2 lg:-end-7 lg:w-1/2" />
        </div>
      </div>
    </section>
  );
}
