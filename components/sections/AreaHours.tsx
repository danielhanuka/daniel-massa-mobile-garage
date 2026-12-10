import Image from "next/image";
import type { ReactNode } from "react";
import { present, site, type Site } from "@/lib/content";
import { decor, illustrations, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { Tape } from "@/components/ui/Tape";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

/*
 * Area and hours (task 3.8): an old folded road map with a few pins, and a
 * note card beside it.
 *
 * Every fact comes from site.json and appears only when present:
 *   serviceArea / serviceAreaList  → the area line and a list of places
 *   hours                          → hours row
 *   arrivalTime (optional, not in site.json yet) → arrival row
 * With all of them missing the card keeps docs/04's invitation ("לא בטוח
 * שאתה בטווח? תתקשר, נמצא פתרון.") and the call / WhatsApp buttons.
 * The pins are decoration only: they mark no real places.
 */

const area = present(site.serviceArea);
const areaList = site.serviceAreaList.map((p) => present(p)).filter((p): p is string => !!p);
const hours = present(site.hours);
const arrival = present((site as Site & { arrivalTime?: string }).arrivalTime);

/* Decorative pin positions on land (the sea is on the left of the map). */
const PINS = [
  "top-1/4 start-1/3",
  "top-1/2 start-1/2 hidden sm:block",
  "top-2/3 start-1/4",
] as const;

function MapPin({ className }: { className: string }) {
  return (
    <Image
      src={decor["map-pin"].src}
      width={decor["map-pin"].width}
      height={decor["map-pin"].height}
      alt=""
      sizes="3rem"
      className={`pointer-events-none absolute z-raised h-auto w-6 -translate-y-full md:w-7 ${className}`}
    />
  );
}

/* Fold creases of a road map: 3 × 2 panels, drawn as faint rules. */
function Creases() {
  return (
    <svg
      viewBox="0 0 300 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full text-ink"
    >
      <path
        d="M100 0 V200 M200 0 V200 M0 100 H300"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 rule-dashed-b">
      <dt className="font-label text-xs tracking-label text-ink-soft">{term}</dt>
      <dd className="text-lg leading-tight font-bold text-ink">{children}</dd>
    </div>
  );
}

export function AreaHours() {
  const hasFacts = Boolean(area || areaList.length || hours || arrival);

  return (
    <section
      id="area"
      aria-labelledby="area-title"
      className="bg-paper py-9"
      style={{ backgroundImage: textureUrl("paper-graph") }}
    >
      <div className="mx-auto max-w-content px-gutter">
        <SectionHeader id="area-title" label="תיק 07 · איפה ומתי" page="08" title="לאן אני מגיע" />

        <PopUp className="relative mt-7 grid items-center gap-7 lg:grid-cols-12 lg:gap-0">
          {/* The road map sheet. */}
          <PopUpLayer height={2} order={0} className="lg:col-span-8">
            <div className="relative bg-paper p-2 shadow-lift-2 lg:-rotate-tilt-1">
              <div className="relative">
                <Image
                  src={illustrations["area-map"].src}
                  width={illustrations["area-map"].width}
                  height={illustrations["area-map"].height}
                  alt=""
                  sizes="(min-width: 64rem) 48rem, 92vw"
                  className="block h-auto w-full"
                />
                <Creases />
                {PINS.map((pos) => (
                  <MapPin key={pos} className={pos} />
                ))}
              </div>
            </div>
          </PopUpLayer>

          {/* The note card, overlapping the map on desktop. */}
          <PopUpLayer height={3} order={1} className="relative z-raised lg:col-span-4 lg:-ms-9">
            <div className="relative rotate-tilt-1 bg-paper-2 px-5 pt-6 pb-6 shadow-lift-3 md:px-6">
              <Tape position="top" size="lg" tilt={-2} />
              {hasFacts && (
                <dl className="mb-5 rule-dashed-t">
                  {area && <Row term="אזור שירות">{area}</Row>}
                  {areaList.length > 0 && (
                    <Row term="מגיע ל">
                      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-base font-medium">
                        {areaList.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </Row>
                  )}
                  {hours && <Row term="שעות">{hours}</Row>}
                  {arrival && <Row term="זמן הגעה">{arrival}</Row>}
                </dl>
              )}
              <p className="font-serif text-xl leading-tight text-ink">
                לא בטוח שאתה בטווח? תתקשר, נמצא פתרון.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <CallButton source="area" />
                <WhatsAppButton source="area" variant="secondary" label="וואטסאפ" />
              </div>
            </div>
          </PopUpLayer>
        </PopUp>
      </div>
    </section>
  );
}
