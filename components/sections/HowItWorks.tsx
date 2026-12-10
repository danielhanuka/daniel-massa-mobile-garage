import Image from "next/image";
import { decor, illustrations, textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";

/*
 * 4 · How it works (task 3.4). Three numbered stickers on graph paper,
 * joined by the hand-drawn line. The supplied line's arrowhead points left,
 * i.e. forward in RTL; it is mirrored only in LTR.
 *
 * The loop window is left out on purpose: there is no video loop yet, and a
 * still photo in a "loop" mount would pretend to be one. Add a LoopWindow
 * here once a loop exists (docs/05-media-plan.md).
 */

const STEPS = [
  {
    art: illustrations["step-1-call"],
    title: "מתקשרים או כותבים.",
    text: "מספרים לי בקצרה מה קרה.",
  },
  {
    art: illustrations["step-2-location"],
    title: "שולחים מיקום.",
    text: "בוואטסאפ, בלחיצה אחת. ככה אני מגיע ישר אליך.",
  },
  {
    art: illustrations["step-3-fix"],
    title: "מטפל במקום.",
    text: "מגיע עם הציוד והחלקים הנפוצים. ברוב המקרים ממשיכים לנסוע.",
  },
] as const;

const TILTS = ["-rotate-tilt-1", "rotate-tilt-2", "-rotate-tilt-2"] as const;

export function HowItWorks() {
  const line = decor["hand-line"];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative bg-paper py-9 rule-b rule-t md:py-10"
      style={{ backgroundImage: textureUrl("paper-graph") }}
    >
      <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter">
        <SectionHeader
          id="how-it-works-title"
          label="תיק 03 · שלושה צעדים"
          page="03"
          title="שיחה אחת, ואני בדרך"
          className="bg-paper p-5 shadow-lift-1 md:w-fit md:pe-9"
        />

        <ol className="grid gap-8 lg:grid-cols-3 lg:gap-7">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-start gap-4">
              {/* the hand-drawn line to the next step (desktop row only) */}
              {i < STEPS.length - 1 && (
                <Image
                  src={line.src}
                  width={line.width}
                  height={line.height}
                  alt=""
                  sizes="20rem"
                  className="pointer-events-none absolute -end-1/3 top-8 hidden w-2/3 lg:block ltr:-scale-x-100"
                />
              )}

              <div className="relative w-10 lg:w-1/2">
                <Image
                  src={step.art.src}
                  width={step.art.width}
                  height={step.art.height}
                  alt=""
                  sizes="(min-width: 64rem) 12rem, 8rem"
                  className="relative block h-auto w-full"
                />
                {/* numbered sticker */}
                <span
                  aria-hidden="true"
                  className={`absolute -start-3 -top-3 inline-grid size-8 place-items-center rounded-sticker bg-mint font-display text-2xl leading-display font-bold text-ink shadow-lift-2 outline-(length:--space-1) outline-white outline-solid ${TILTS[i]}`}
                >
                  <span dir="ltr">{i + 1}</span>
                </span>
              </div>

              <div className="flex max-w-measure flex-col gap-2 bg-paper px-4 py-3 shadow-lift-1 rule">
                <h3 className="font-display text-2xl leading-display font-bold text-ink">
                  <span className="sr-only">שלב {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-base leading-body text-ink">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
