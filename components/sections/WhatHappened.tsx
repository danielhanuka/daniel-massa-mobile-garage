import Image from "next/image";
import { pickerServices, type ServiceSlug } from "@/lib/content";
import { illustrations } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import type { IndexTabColor } from "@/components/ui/IndexTab";
import { WhatsAppButton } from "@/components/ui/ContactButtons";

/*
 * 2 · "מה קרה?" fault picker (task 3.2). Six binder index tabs, nothing
 * selected at first. Picking one opens a short card: what to do until I
 * arrive + a WhatsApp button with that fault's prepared message (the
 * location suffix is added by whatsappHref). Analytics source per fault.
 *
 * Tabs come from pickerServices (services.json `pickerLabel`), in the order
 * of docs/04-copy-he.md §2. "משהו אחר" (roadside-rescue in the JSON) uses
 * the docs/04 wording for its tip and the generic picker illustration.
 */

const ORDER: ServiceSlug[] = [
  "battery",
  "puncture",
  "wrong-fuel",
  "diagnostics",
  "immobilizer",
  "roadside-rescue",
];

const OTHER: ServiceSlug = "roadside-rescue";
/** docs/04 §2, row "משהו אחר". */
const OTHER_TIP = "ספר לי בשתי מילים מה קורה, ואם אפשר צרף תמונה או סרטון קצר.";

/* Tab paper per fault (never volt). */
const COLOR: Record<string, IndexTabColor> = {
  battery: "kraft",
  puncture: "mint",
  "wrong-fuel": "signal",
  diagnostics: "petrol",
  immobilizer: "ink",
  "roadside-rescue": "paper",
};

function art(slug: ServiceSlug) {
  return slug === OTHER ? illustrations["picker-other"] : illustrations[`service-${slug}`];
}

export function WhatHappened() {
  const faults = [...pickerServices].sort(
    (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug),
  );

  const items: TabItem[] = faults.map((service) => {
    const image = art(service.slug);
    const tip = service.slug === OTHER ? OTHER_TIP : service.untilArrival;
    return {
      id: service.slug,
      color: COLOR[service.slug] ?? "kraft",
      label: (
        <span className="flex items-center gap-2">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt=""
            sizes="1.5rem"
            className="size-5 shrink-0"
          />
          {service.pickerLabel}
        </span>
      ),
      content: (
        <div className="grid items-start gap-5 md:grid-cols-12 md:gap-6">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt=""
            sizes="(min-width: 48rem) 10rem, 6rem"
            className="order-last w-9 justify-self-end -rotate-tilt-2 md:order-none md:col-span-3 md:w-full md:justify-self-center"
          />
          <div className="flex flex-col items-start gap-4 md:col-span-9">
            <h3 className="font-display text-2xl leading-display font-bold text-ink">
              מה לעשות עד שאגיע
            </h3>
            <p className="max-w-measure text-lg leading-body text-ink">{tip}</p>
            {/* the prepared message, typed on a receipt slip */}
            <p className="max-w-measure rotate-tilt-1 bg-paper-2 px-4 py-3 font-label text-sm leading-body text-ink shadow-lift-1 rule-dashed">
              <span className="block text-xs tracking-label text-ink-soft">ההודעה שתישלח:</span>
              {service.whatsappText}
            </p>
            <WhatsAppButton
              source={`picker-${service.slug}`}
              text={service.whatsappText}
              label="שלח לי בוואטסאפ"
              size="lg"
            />
          </div>
        </div>
      ),
    };
  });

  return (
    <section
      id="what-happened"
      aria-labelledby="what-happened-title"
      className="relative bg-paper-2 py-9 rule-t md:py-10"
    >
      <div className="mx-auto flex max-w-content flex-col gap-7 px-gutter">
        <SectionHeader
          id="what-happened-title"
          label="תיק 01 · אבחון מהיר"
          page="01"
          title="מה קרה?"
          lead="בחר, ותישלח אליי הודעה מוכנה. נשאר רק לצרף מיקום."
        />
        <Tabs
          items={items}
          allowEmpty
          labelledBy="what-happened-title"
          sheetClassName="shadow-lift-3"
        />
      </div>
    </section>
  );
}
