import type { Metadata } from "next";
import Image from "next/image";
import { gallery, getService, present, site, type ServiceSlug } from "@/lib/content";
import { illustrations, photos, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { Unfold } from "@/components/motion/Unfold";
import { GalleryGrid, type GalleryEntry } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "גלריה: הרכבים שעברו אצלי",
  description:
    "האלבום של המוסך הנייד: רכבים, אופנועים ועבודות בשטח. כל רכב הוא סיפור. חייגו או שלחו וואטסאפ.",
  alternates: { canonical: "/gallery" },
};

/*
 * Until content/gallery.json has real customer cars, the wall shows the
 * generic work photos (mood photos, no faces), captioned only with the kind
 * of work. Never a model, year or customer.
 */
const FALLBACK: { key: keyof typeof photos; service?: ServiceSlug; caption?: string; alt: string }[] =
  [
    {
      key: "service-battery",
      service: "battery",
      alt: "ידיים בכפפות מחברות כבל התנעה אדום למצבר של רכב",
    },
    {
      key: "service-mobile-garage",
      service: "mobile-garage",
      alt: "רכב שירות לבן עם דלתות אחוריות פתוחות ומדפי ציוד",
    },
    {
      key: "service-electrical",
      service: "electrical",
      alt: "ידיים בודקות קופסת פיוזים ברכב עם מודד חשמל",
    },
    {
      key: "service-puncture",
      service: "puncture",
      alt: "ידיים מתקנות פנצ'ר בצמיג של רכב מורם על ג'ק",
    },
    {
      key: "service-diagnostics",
      service: "diagnostics",
      alt: "יד מחזיקה מחשב דיאגנוסטיקה שמחובר לשקע מתחת להגה",
    },
    {
      key: "service-wheel-change",
      service: "wheel-change",
      alt: "ידיים משחררות ברגי גלגל במפתח צלב, ולידן צמיג רזרבי",
    },
    {
      key: "service-roadside-rescue",
      service: "roadside-rescue",
      alt: "משולש אזהרה על הכביש, ומאחוריו רכב תקוע ורכב שירות",
    },
    {
      key: "service-wrong-fuel",
      service: "wrong-fuel",
      alt: "ידיים בכפפות שואבות דלק מפתח המכל אל ג'ריקן",
    },
    {
      key: "service-immobilizer",
      service: "immobilizer",
      alt: "יד מקישה על קודנית ליד ההגה",
    },
    {
      key: "tools-flatlay",
      caption: "כלי העבודה",
      alt: "כלי עבודה מסודרים על קרטון: מפתחות, בוקסות, צבתות, מודד חשמל וכבלי התנעה",
    },
  ];

function realEntries(): GalleryEntry[] {
  return gallery
    .filter((item) => present(item.src) && present(item.alt))
    .map((item, i) => ({
      id: `g-${i}`,
      type: item.type,
      src: item.src,
      bw: item.bw,
      poster: item.poster,
      category: item.category,
      alt: item.alt,
      caption: { model: item.model, year: item.year, work: item.work },
      width: 1600,
      height: 1200,
    }));
}

function fallbackEntries(): GalleryEntry[] {
  return FALLBACK.map((f) => ({
    id: f.key,
    type: "photo",
    src: photos[f.key].src,
    category: "field",
    alt: f.alt,
    caption: f.caption ?? (f.service ? (getService(f.service)?.title ?? "") : ""),
    width: photos[f.key].width,
    height: photos[f.key].height,
  }));
}

export default function GalleryPage() {
  const real = realEntries();
  const hasReal = real.length > 0;
  const items = hasReal ? real : fallbackEntries();
  const instagram = present(site.social.instagram);

  return (
    <div className="overflow-x-clip">
      <section
        aria-labelledby="gallery-title"
        className="relative mx-auto max-w-content px-gutter pt-7 pb-8"
      >
        <div className="relative">
          <SectionHeader
            as="h1"
            id="gallery-title"
            size="hero"
            label="תיק 05 · האלבום"
            page="05"
            title="הרכבים שעברו אצלי"
            lead={
              hasReal
                ? "כל רכב הוא סיפור. כמה מהיפים שיצא לי לטפל בהם."
                : "האלבום מתמלא. בינתיים, ככה נראית העבודה בשטח."
            }
          />
          {!hasReal && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-5 top-7 hidden w-1/3 max-w-sm rotate-tilt-2 md:block lg:-end-7"
            >
              <Image
                src={illustrations["placeholder-car"].src}
                width={illustrations["placeholder-car"].width}
                height={illustrations["placeholder-car"].height}
                sizes="25vw"
                alt=""
                className="h-auto w-full opacity-90"
              />
            </div>
          )}
        </div>
      </section>

      <section
        aria-labelledby="gallery-wall"
        className="relative py-8"
        style={{ backgroundImage: textureUrl("paper-graph") }}
      >
        <div className="mx-auto flex max-w-content flex-col gap-6 px-gutter">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="gallery-wall" className="font-display text-2xl leading-display text-ink">
              {hasReal ? "האלבום" : "עבודות בשטח"}
            </h2>
            {!hasReal && (
              <p className="-rotate-tilt-1 bg-paper px-3 py-1 font-label text-xs tracking-label text-ink shadow-lift-1">
                תצלומים להמחשה
              </p>
            )}
          </div>
          <GalleryGrid items={items} />

          {!hasReal && (
            <div className="grid gap-6 sm:grid-cols-2">
              {(["placeholder-car", "placeholder-motorcycle"] as const).map((key, i) => (
                <div
                  key={key}
                  className={`relative bg-paper-2 p-5 shadow-lift-1 rule-dashed ${i ? "rotate-tilt-1" : "-rotate-tilt-1"}`}
                >
                  <Image
                    src={illustrations[key].src}
                    width={illustrations[key].width}
                    height={illustrations[key].height}
                    sizes="(min-width: 40rem) 40vw, 90vw"
                    alt=""
                    className="mx-auto h-auto w-3/4 opacity-60 grayscale"
                  />
                  <p className="mx-auto w-fit bg-paper px-3 py-1 font-label text-xs tracking-label text-ink">
                    {i ? "מקום שמור לאופנוע הבא" : "מקום שמור לרכב הבא"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="gallery-cta" className="mx-auto max-w-content px-gutter py-9">
        <Unfold>
        <div className="relative flex flex-col gap-5 bg-paper-2 p-6 shadow-lift-3 md:flex-row md:items-end md:justify-between md:p-8">
          <div className="flex flex-col gap-3">
            <h2
              id="gallery-cta"
              className="max-w-measure font-display text-3xl leading-display text-ink"
            >
              שמור את המספר. יום אחד תודה לי.
            </h2>
            {instagram && (
              <TextLink href={instagram} target="_blank" rel="noopener noreferrer">
                עבודות אחרונות באינסטגרם
              </TextLink>
            )}
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton source="gallery" size="lg" showNumber />
            <WhatsAppButton source="gallery" label="וואטסאפ" variant="secondary" />
          </div>
        </div>
        </Unfold>
      </section>
    </div>
  );
}
