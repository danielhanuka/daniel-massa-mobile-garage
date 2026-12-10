import Image from "next/image";
import { gallery, getService, present, type GalleryItem } from "@/lib/content";
import { decor, photos, textureUrl } from "@/lib/media";
import { PhotoFrame, type PhotoCaption } from "@/components/ui/PhotoFrame";
import { LoopWindow } from "@/components/ui/LoopWindow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

/*
 * Gallery wall (task 3.6): an old black album page with photos taped and
 * pinned on it. The largest photo is the focal point; colour is revealed on
 * hover / tap (PhotoFrame).
 *
 * Real data: featured items from content/gallery.json, captioned
 * "[דגם] · [שנה] · [מה נעשה]".
 * While gallery.json is empty: the generic mood photos from lib/media,
 * captioned ONLY with the kind of work (the service title). Never a model,
 * year, customer or a claim that a photo is a specific job.
 */

type Tilt = -2 | -1 | 1 | 2;
type Holder = "tape" | "pin" | "corners";

type WallPhoto = {
  key: string;
  type: "photo" | "loop";
  src: string;
  bw?: string | null;
  poster?: string | null;
  alt: string;
  width: number;
  height: number;
  caption?: PhotoCaption | string;
};

/* Collage slots: span, tilt, holder. Slot 0 is the focal point. */
const SLOTS: { cell: string; tilt: Tilt; holder: Holder; lift: 2 | 3; cut: 1 | 2 | 3 }[] = [
  { cell: "col-span-2 lg:col-span-7 lg:row-span-2", tilt: -1, holder: "tape", lift: 3, cut: 1 },
  { cell: "col-span-1 lg:col-span-5 lg:ps-6", tilt: 2, holder: "pin", lift: 2, cut: 2 },
  { cell: "col-span-1 lg:col-span-5 lg:pe-8", tilt: -2, holder: "tape", lift: 2, cut: 3 },
  { cell: "col-span-1 lg:col-span-4", tilt: 1, holder: "pin", lift: 2, cut: 1 },
  { cell: "col-span-1 lg:col-span-3 lg:mt-8", tilt: -1, holder: "corners", lift: 2, cut: 2 },
  { cell: "col-span-2 lg:col-span-5 lg:-mt-4", tilt: 2, holder: "tape", lift: 2, cut: 3 },
];

const TAPES = [decor["tape-01"], decor["tape-02"], decor["tape-03"]] as const;

const SIZES_FOCAL = "(min-width: 64rem) 42rem, 92vw";
const SIZES_SMALL = "(min-width: 64rem) 28rem, 46vw";

/* Fallback: generic mood photos, captioned by the kind of work only. */
const MOOD: { photo: keyof typeof photos; service?: string; alt: string }[] = [
  {
    photo: "service-mobile-garage",
    service: "mobile-garage",
    alt: "רכב שירות לבן עם דלתות אחוריות פתוחות ומדפי כלים בתוכו, חונה ברחוב",
  },
  {
    photo: "service-battery",
    service: "battery",
    alt: "ידיים בכפפות עבודה מחברות כבלי התנעה למצבר של רכב",
  },
  {
    photo: "service-electrical",
    service: "electrical",
    alt: "ידיים בודקות קופסת נתיכים בתא המנוע עם מודד חשמל",
  },
  {
    photo: "service-puncture",
    service: "puncture",
    alt: "ידיים מטפלות בצמיג של רכב מורם על ג׳ק בצד הדרך",
  },
  {
    photo: "service-wrong-fuel",
    service: "wrong-fuel",
    alt: "ידיים בכפפות שואבות דלק מפתח המכל של רכב אל ג׳ריקן",
  },
  {
    photo: "tools-flatlay",
    alt: "כלי עבודה מסודרים על קרטון: מפתחות, בוקסות, צבתות, כבלי התנעה ומודד חשמל",
  },
];

function fromGallery(items: GalleryItem[]): WallPhoto[] {
  return items
    .filter((item) => item.featured && present(item.src) && present(item.alt))
    .slice(0, SLOTS.length)
    .map((item, i) => ({
      key: `g-${i}`,
      type: item.type,
      src: item.src,
      bw: item.bw,
      poster: item.poster,
      alt: item.alt,
      width: 1600,
      height: 1200,
      caption: { model: item.model, year: item.year, work: item.work },
    }));
}

function fromMood(): WallPhoto[] {
  return MOOD.map((m) => {
    const p = photos[m.photo];
    const title = m.service ? present(getService(m.service)?.title) : null;
    return {
      key: m.photo,
      type: "photo",
      src: p.src,
      alt: m.alt,
      width: p.width,
      height: p.height,
      caption: title ?? undefined,
    };
  });
}

function Pin() {
  return (
    <Image
      src={decor["pushpin-red"].src}
      width={decor["pushpin-red"].width}
      height={decor["pushpin-red"].height}
      alt=""
      sizes="3rem"
      className="pointer-events-none absolute inset-x-0 -top-5 z-raised mx-auto size-7"
    />
  );
}

function TapeStrip({ index }: { index: number }) {
  const t = TAPES[index % TAPES.length];
  return (
    <Image
      src={t.src}
      width={t.width}
      height={t.height}
      alt=""
      sizes="8rem"
      className="pointer-events-none absolute inset-x-0 -top-4 z-raised mx-auto h-auto w-9 -rotate-tilt-2 lg:w-10"
    />
  );
}

function WallItem({ item, index }: { item: WallPhoto; index: number }) {
  const slot = SLOTS[index];
  const focal = index === 0;

  if (item.type === "loop") {
    const isWebm = item.src.endsWith(".webm");
    const label =
      typeof item.caption === "object"
        ? [item.caption.model, item.caption.year, item.caption.work]
            .map((p) => present(p))
            .filter(Boolean)
            .join(" · ")
        : "";
    return (
      <LoopWindow
        webm={isWebm ? item.src : null}
        mp4={isWebm ? null : item.src}
        poster={item.poster}
        label={item.alt}
        mountLabel={label || undefined}
      />
    );
  }

  return (
    <div className="relative">
      <PhotoFrame
        src={item.src}
        bw={item.bw}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={focal ? SIZES_FOCAL : SIZES_SMALL}
        caption={item.caption}
        holder={slot.holder === "corners" ? "corners" : "none"}
        tilt={slot.tilt}
        lift={slot.lift}
        cut={slot.cut}
      />
      {slot.holder === "pin" && <Pin />}
      {slot.holder === "tape" && <TapeStrip index={index} />}
    </div>
  );
}

export function GalleryWall() {
  const real = fromGallery(gallery);
  const usingMood = real.length === 0;
  const items = usingMood ? fromMood() : real;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-paper py-9">
      <div className="mx-auto max-w-content px-gutter">
        <SectionHeader
          id="gallery-title"
          label="תיק 05 · האלבום"
          page="06"
          title="הרכבים שעברו אצלי"
          lead={usingMood ? undefined : "כל רכב הוא סיפור. כמה מהיפים שיצא לי לטפל בהם."}
        />

        {/* The black album page: one sheet, photos glued on top. */}
        <div
          className="relative mt-7 bg-ink px-4 pt-8 pb-7 shadow-lift-2 md:px-7 lg:px-8"
          style={{ backgroundImage: textureUrl("paper-album") }}
        >
          <PopUp className="grid grid-cols-2 items-start gap-x-4 gap-y-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-9">
            {items.map((item, i) => (
              <PopUpLayer
                key={item.key}
                height={i === 0 ? 3 : 2}
                order={i}
                className={SLOTS[i].cell}
              >
                <WallItem item={item} index={i} />
                {i === 0 && (
                  <div className="relative ms-auto mt-7 w-fit max-w-measure rotate-tilt-1 bg-paper px-5 py-4 text-ink shadow-lift-2">
                    {usingMood && (
                      <p className="font-serif text-base leading-body">
                        תצלומי אווירה מהמקצוע. התצלומים מהעבודות שלי בדרך לאלבום.
                      </p>
                    )}
                    <TextLink href="/gallery">לכל האלבום</TextLink>
                  </div>
                )}
              </PopUpLayer>
            ))}
          </PopUp>
        </div>
      </div>
    </section>
  );
}
