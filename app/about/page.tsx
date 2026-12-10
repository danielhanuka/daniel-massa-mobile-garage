import type { Metadata } from "next";
import Image from "next/image";
import { present, site } from "@/lib/content";
import { decor, illustrations, photos, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { Unfold } from "@/components/motion/Unfold";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

export const metadata: Metadata = {
  title: "הסיפור: דור שלישי במוסך",
  description:
    "דניאל, מכונאי מוסמך דור שלישי עם הכשרה בחשמל רכב, מיזוג ומכונאות. הסיפור המלא, ההסמכות, הרכב והציוד של המוסך הנייד.",
  alternates: { canonical: "/about" },
};

/*
 * /about (task 4.5): an album spread. All story text is docs/04 §5, split
 * into its three chapters. The family details are not known yet, so the
 * grandfather / father chapters keep only the docs/04 sentence and a
 * labelled paper placeholder for the old photo. Nothing is invented.
 */

const ownerTitle = present(site.ownerTitle);

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Paper photo corners from the decor set, on all four corners of the parent. */
function Corners() {
  const c = decor["photo-corner"];
  const img = (className: string) => (
    <Image
      src={c.src}
      width={c.width}
      height={c.height}
      sizes="3rem"
      alt=""
      aria-hidden="true"
      className={cx("pointer-events-none absolute z-raised size-7 md:size-8", className)}
    />
  );
  return (
    <>
      {img("-top-2 -end-2 ltr:-scale-x-100")}
      {img("-top-2 -start-2 rtl:-scale-x-100")}
      {img("-bottom-2 -end-2 -scale-y-100 ltr:-scale-x-100")}
      {img("-bottom-2 -start-2 -scale-y-100 rtl:-scale-x-100")}
    </>
  );
}

/** Round "certified" sticker from the decor set, lettered in HTML/SVG. */
function CertifiedSticker({ className }: { className?: string }) {
  const s = decor["sticker-certified"];
  return (
    <span role="img" aria-label="מכונאי מוסמך" className={cx("relative block", className)}>
      <Image
        src={s.src}
        width={s.width}
        height={s.height}
        sizes="12rem"
        alt=""
        className="block h-auto w-full"
      />
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 size-full text-petrol"
      >
        <path id="cert-arc" d="M50 50 m-34 0 a34 34 0 1 1 68 0" fill="none" />
        <text fill="currentColor" fontSize={9} fontWeight={700} className="font-label">
          <textPath href="#cert-arc" startOffset="50%" textAnchor="middle">
            מכונאי מוסמך
          </textPath>
        </text>
      </svg>
    </span>
  );
}

const chapters = [
  {
    id: "chapter-1",
    label: "פרק 1",
    title: "סבא",
    text: ["סבא שלי היה מכונאי."],
    photo: "סבא במוסך",
  },
  {
    id: "chapter-2",
    label: "פרק 2",
    title: "אבא",
    text: ["אבא שלי המשיך."],
    photo: "אבא במוסך",
  },
  {
    id: "chapter-3",
    label: "פרק 3",
    title: "דניאל",
    text: [
      "גדלתי בין מפתחות שוודיים, ריח של שמן וקופסאות ברגים. ואני למדתי את המקצוע עוד לפני שידעתי לנהוג.",
      "היום אני מכונאי מוסמך עם הכשרה בחשמל רכב, מיזוג ומכונאות, ואת כל זה אני מביא אליך, לאן שנתקעת.",
    ],
    photo: "דניאל ליד רכב השירות",
  },
] as const;

export default function AboutPage() {
  const story = illustrations["story-garage"];
  const certs = illustrations["about-certificates"];

  return (
    <div className="overflow-x-clip">
      {/* Opening spread */}
      <section aria-labelledby="about-title" className="mx-auto max-w-content px-gutter pt-7 pb-8">
        <div className="grid items-center gap-7 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-3">
            <SectionHeader
              as="h1"
              id="about-title"
              size="hero"
              label="תיק 04 · הסיפור"
              page="04"
              title="דור שלישי. נולדתי במוסך."
            />
            <blockquote className="relative max-w-measure -rotate-tilt-1 bg-paper-2 p-5 shadow-lift-2 rule-s rule-thick">
              <p className="font-serif text-xl leading-tight text-ink">
                &quot;רכב תקוע זה יום שנהרס. התפקיד שלי להחזיר לך אותו.&quot;
              </p>
            </blockquote>
          </div>
          <PopUp className="relative lg:col-span-2">
            <PopUpLayer height={2} order={0}>
              <Image
                src={story.src}
                width={story.width}
                height={story.height}
                sizes="(min-width: 64rem) 36vw, 90vw"
                alt=""
                className="h-auto w-full"
              />
            </PopUpLayer>
          </PopUp>
        </div>
      </section>

      {/* The album: three chapters on black album pages */}
      <section
        aria-labelledby="about-chapters"
        className="bg-ink py-9"
        style={{ backgroundImage: textureUrl("paper-album") }}
      >
        <div className="mx-auto flex max-w-content flex-col gap-9 px-gutter">
          <h2 id="about-chapters" className="font-display text-3xl leading-display text-white">
            שלושה דורות
          </h2>
          {chapters.map((ch, i) => (
            <Unfold key={ch.id} as="article">
              <div
                className={cx(
                  "grid items-center gap-7 md:grid-cols-2",
                  i % 2 === 1 && "md:[&>*:first-child]:order-2",
                )}
              >
                <PhotoFrame
                  alt={ch.photo}
                  placeholderLabel={ch.photo}
                  width={800}
                  height={600}
                  holder="corners"
                  tilt={i % 2 ? 2 : -2}
                  cut={((i % 3) + 1) as 1 | 2 | 3}
                  lift={3}
                  className={cx("mx-auto w-full", i < 2 && "max-w-measure")}
                />
                <div
                  className={cx(
                    "relative bg-paper p-6 shadow-lift-3",
                    i % 2 ? "-rotate-tilt-1" : "rotate-tilt-1",
                  )}
                >
                  <Corners />
                  <p className="font-label text-xs font-bold tracking-label text-ink-soft">
                    {ch.label}
                  </p>
                  <h3 id={ch.id} className="font-display text-3xl leading-display text-ink">
                    {ch.title}
                  </h3>
                  <div className="mt-4 flex max-w-measure flex-col gap-3">
                    {ch.text.map((t) => (
                      <p key={t} className="font-serif text-lg leading-body text-ink">
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </Unfold>
          ))}
        </div>
      </section>

      {/* Certifications */}
      {ownerTitle && (
        <section aria-labelledby="about-certs" className="mx-auto max-w-content px-gutter py-9">
          <div className="grid items-center gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-5">
              <SectionHeader id="about-certs" label="תיק 04 · הסמכות" title="הסמכות" />
              <ul className="flex flex-col gap-3">
                {ownerTitle.split("·").map((line) => (
                  <li
                    key={line}
                    className="w-fit bg-paper-2 px-4 py-2 font-label text-base font-bold tracking-label text-ink shadow-lift-1 rule-b"
                  >
                    {line.trim()}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <Image
                src={certs.src}
                width={certs.width}
                height={certs.height}
                sizes="(min-width: 48rem) 45vw, 90vw"
                alt=""
                className="h-auto w-full"
              />
              <CertifiedSticker className="absolute start-0 -bottom-4 w-1/3 -rotate-tilt-2 md:-start-4" />
            </div>
          </div>
        </section>
      )}

      {/* The vehicle and the equipment */}
      <section
        aria-labelledby="about-gear"
        className="py-9"
        style={{ backgroundImage: textureUrl("paper-graph") }}
      >
        <div className="mx-auto flex max-w-content flex-col gap-7 px-gutter">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              id="about-gear"
              label="תיק 04 · הרכב והציוד"
              title="הרכב והציוד"
              lead="מוסך שלם על גלגלים. רוב התקלות נפתרות במקום, בלי גרר ובלי לחכות לתור."
            />
            <p className="-rotate-tilt-1 bg-paper px-3 py-1 font-label text-xs tracking-label text-ink shadow-lift-1">
              תצלומים להמחשה
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-5">
            <PhotoFrame
              src={photos["service-mobile-garage"].src}
              alt="רכב שירות לבן עם דלתות אחוריות פתוחות ומדפי ציוד"
              width={photos["service-mobile-garage"].width}
              height={photos["service-mobile-garage"].height}
              sizes="(min-width: 48rem) 55vw, 90vw"
              caption="מוסך נייד"
              tilt={-1}
              lift={3}
              className="md:col-span-3"
            />
            <PhotoFrame
              src={photos["tools-flatlay"].src}
              alt="כלי עבודה מסודרים על קרטון: מפתחות, בוקסות, צבתות, מודד חשמל וכבלי התנעה"
              width={photos["tools-flatlay"].width}
              height={photos["tools-flatlay"].height}
              sizes="(min-width: 48rem) 36vw, 90vw"
              caption="כלי העבודה"
              holder="corners"
              tilt={2}
              cut={3}
              className="self-end md:col-span-2"
            />
          </div>
        </div>
      </section>

      {/* One action */}
      <section aria-labelledby="about-cta" className="mx-auto max-w-content px-gutter py-9">
        <div className="flex flex-col gap-5 bg-paper-2 p-6 shadow-lift-3 md:flex-row md:items-center md:justify-between md:p-8">
          <h2
            id="about-cta"
            className="max-w-measure font-display text-3xl leading-display text-ink"
          >
            שמור את המספר. יום אחד תודה לי.
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton source="about" size="lg" showNumber />
            <WhatsAppButton source="about" label="וואטסאפ" variant="secondary" />
          </div>
        </div>
      </section>
    </div>
  );
}
