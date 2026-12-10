import Image from "next/image";
import { decor, illustrations, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

/*
 * 5 · The story (task 3.5). An album spread on black album paper: the
 * first-person text on a cream sheet (start page), the pull quote as the
 * focal point in large Frank Ruhl Libre, and the paper-cut garage
 * illustration held by photo corners (end page). The illustration stands
 * in for family photos that do not exist yet and is labelled as an
 * illustration. The layers pop up when the spread enters (PopUp).
 */

const STORY =
  "גדלתי בין מפתחות שוודיים, ריח של שמן וקופסאות ברגים. סבא שלי היה מכונאי, אבא שלי המשיך, ואני למדתי את המקצוע עוד לפני שידעתי לנהוג. היום אני מכונאי מוסמך עם הכשרה בחשמל רכב, מיזוג ומכונאות, ואת כל זה אני מביא אליך, לאן שנתקעת.";

const QUOTE = "רכב תקוע זה יום שנהרס. התפקיד שלי להחזיר לך אותו.";

/** Four album corners from the supplied artwork (drawn as a top-right corner). */
function PhotoCorners() {
  const c = decor["photo-corner"];
  const base = "pointer-events-none absolute z-raised h-auto w-7";
  const pos = [
    "-top-2 -start-2 ltr:-scale-x-100",
    "-top-2 -end-2 rtl:-scale-x-100",
    "-bottom-2 -start-2 -scale-y-100 ltr:-scale-x-100",
    "-bottom-2 -end-2 -scale-y-100 rtl:-scale-x-100",
  ];
  return (
    <>
      {pos.map((p) => (
        <Image
          key={p}
          src={c.src}
          width={c.width}
          height={c.height}
          alt=""
          sizes="3rem"
          className={`${base} ${p}`}
        />
      ))}
    </>
  );
}

export function Story() {
  const garage = illustrations["story-garage"];

  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative bg-ink py-9 md:py-10"
      style={{ backgroundImage: textureUrl("paper-album") }}
    >
      <PopUp className="relative mx-auto grid max-w-content gap-8 px-gutter lg:grid-cols-2 lg:gap-9">
        {/* the album's spine fold */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-1/2 hidden w-px bg-paper opacity-20 lg:block"
        />

        {/* ---- start page: the text sheet ---- */}
        <PopUpLayer height={1} order={0} className="flex flex-col gap-7">
          <div className="flex flex-col gap-5 bg-paper p-5 shadow-lift-2 md:p-6 lg:-rotate-tilt-1">
            <SectionHeader
              id="story-title"
              label="תיק 04 · הסיפור"
              page="04"
              title="דור שלישי. נולדתי במוסך."
            />
            <p className="max-w-measure font-serif text-lg leading-body text-ink">{STORY}</p>
            <TextLink href="/about" className="self-start">
              לסיפור המלא
            </TextLink>
          </div>
        </PopUpLayer>

        {/* ---- end page: the pull quote (focal point) and the illustration ---- */}
        <div className="flex flex-col gap-8 lg:pt-7">
          <PopUpLayer height={3} order={1}>
            <figure className="relative">
              <blockquote className="font-serif text-2xl leading-tight font-medium text-white md:text-3xl">
                <p>
                  <span aria-hidden="true" className="text-signal">
                    &quot;
                  </span>
                  {QUOTE}
                  <span aria-hidden="true" className="text-signal">
                    &quot;
                  </span>
                </p>
              </blockquote>
              <figcaption className="mt-4 font-label text-xs tracking-label text-white">
                דניאל
              </figcaption>
            </figure>
          </PopUpLayer>

          <PopUpLayer height={2} order={2} className="mx-auto w-5/6 lg:ms-7 lg:me-0 lg:w-3/4">
            <figure className="relative rotate-tilt-1">
              <div className="relative bg-paper-2 p-4 shadow-lift-2">
                <Image
                  src={garage.src}
                  width={garage.width}
                  height={garage.height}
                  alt="איור נייר גזור של מוסך ישן עם דלת גלילה פתוחה, צמיגים ורכב כחול בחזית"
                  sizes="(min-width: 64rem) 28rem, 80vw"
                  className="block h-auto w-full"
                />
                <PhotoCorners />
              </div>
              <figcaption className="relative z-raised ms-5 -mt-3 w-fit -rotate-tilt-1 bg-paper px-3 py-1 font-label text-xs tracking-label text-ink shadow-lift-1">
                איור · המוסך
              </figcaption>
            </figure>
          </PopUpLayer>
        </div>
      </PopUp>
    </section>
  );
}
