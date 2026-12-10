import type { Metadata } from "next";
import Image from "next/image";
import { illustrations } from "@/lib/media";
import { CallButton } from "@/components/ui/ContactButtons";
import { TextLink } from "@/components/ui/TextLink";
import { Tape } from "@/components/ui/Tape";

/* 404 (task 4.8): copy from docs/04-copy-he.md (מיקרו-קופי). */

export const metadata: Metadata = {
  title: "הדף לא נמצא",
  robots: { index: false },
};

export default function NotFound() {
  const gauge = illustrations["404-fuel-gauge"];
  return (
    <div className="overflow-x-clip">
      <div className="relative mx-auto grid max-w-content gap-7 px-gutter py-9 lg:grid-cols-12 lg:items-center">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -end-6 top-4 font-display text-hero leading-display font-bold text-ink opacity-10 select-none"
        >
          <span dir="ltr">404</span>
        </p>

        <div className="relative z-raised lg:col-span-7">
          <div className="relative bg-paper-2 p-6 shadow-lift-3 rule-thick md:p-8">
            <Tape position="top-start" size="lg" />
            <p className="mb-5 flex items-baseline justify-between gap-3 pb-3 font-label text-xs tracking-label text-ink-soft rule-dashed-b">
              <span className="font-bold text-ink">תיק 404</span>
              <span>
                <span aria-hidden="true">עמ׳ </span>
                <span className="sr-only">עמוד </span>
                <span dir="ltr">404</span>
              </span>
            </p>
            <h1 className="font-display text-hero leading-display font-bold text-balance text-ink">
              הדף הזה נשאר בלי דלק.
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <CallButton source="not_found" size="lg" showNumber />
              <TextLink href="/">חזרה לעמוד הבית</TextLink>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-measure lg:col-span-5">
          <Image
            src={gauge.src}
            width={gauge.width}
            height={gauge.height}
            alt=""
            sizes="(min-width: 64rem) 35vw, 90vw"
            className="h-auto w-full rotate-tilt-2"
          />
        </div>
      </div>
    </div>
  );
}
