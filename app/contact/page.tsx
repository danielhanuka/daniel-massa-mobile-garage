import type { Metadata } from "next";
import Image from "next/image";
import { present, site } from "@/lib/content";
import { decor, illustrations, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "יצירת קשר: חייגו או שלחו וואטסאפ",
  description:
    "נתקעת? חייג לדניאל או שלח וואטסאפ עם מיקום. אפשר גם להשאיר שם, טלפון ומה קרה, וההודעה נפתחת מוכנה בוואטסאפ.",
  alternates: { canonical: "/contact" },
};

const area = present(site.serviceArea);
const hours = present(site.hours);

export default function ContactPage() {
  const clip = decor.paperclip;
  const map = illustrations["area-map"];

  return (
    <div className="overflow-x-clip">
      <section
        aria-labelledby="contact-title"
        className="mx-auto max-w-content px-gutter pt-7 pb-8"
      >
        <div className="flex flex-col gap-7">
          <SectionHeader
            as="h1"
            id="contact-title"
            size="hero"
            label="תיק 09 · קשר"
            page="09"
            title="שיחה אחת, ואני בדרך"
            lead="מתקשרים או כותבים. מספרים לי בקצרה מה קרה."
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton source="contact" size="lg" showNumber />
            <WhatsAppButton
              source="contact"
              size="lg"
              variant="secondary"
              label="או שלח וואטסאפ עם מיקום"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-title"
        className="py-9"
        style={{ backgroundImage: textureUrl("paper-kraft") }}
      >
        <div className="mx-auto max-w-content px-gutter">
          <div className="relative mx-auto max-w-measure -rotate-tilt-1 bg-paper p-6 pt-8 shadow-lift-3 md:p-8">
            <Image
              src={clip.src}
              width={clip.width}
              height={clip.height}
              sizes="3rem"
              alt=""
              className="pointer-events-none absolute start-7 -top-5 z-raised h-auto w-7 rotate-tilt-2"
            />
            <div className="flex rotate-tilt-1 flex-col gap-6">
              <h2
                id="contact-form-title"
                className="font-display text-2xl leading-display text-ink rule-b"
              >
                טופס קשר
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {(area || hours) && (
        <section aria-labelledby="contact-area" className="mx-auto max-w-content px-gutter py-9">
          <div className="grid items-center gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <SectionHeader id="contact-area" label="תיק 07 · איפה ומתי" title="לאן אני מגיע" />
              {area && (
                <p className="max-w-measure text-lg leading-body text-ink">
                  {area}. לא בטוח שאתה בטווח? תתקשר, נמצא פתרון.
                </p>
              )}
              {hours && <p className="font-label text-base tracking-label text-ink">{hours}</p>}
            </div>
            {area && (
              <Image
                src={map.src}
                width={map.width}
                height={map.height}
                sizes="(min-width: 48rem) 45vw, 90vw"
                alt=""
                className="h-auto w-full rotate-tilt-1 shadow-lift-2"
              />
            )}
          </div>
        </section>
      )}
    </div>
  );
}
