import { completeFaq } from "@/lib/content";
import { textureUrl } from "@/lib/media";
import { Drawer } from "@/components/ui/Drawer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Unfold } from "@/components/motion/Unfold";

/*
 * FAQ (task 3.9): the card-file cabinet. Only complete questions
 * (completeFaq: no "[למלא" anywhere); the section disappears when none are left.
 */

export function Faq() {
  if (completeFaq.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-paper py-9"
      style={{ backgroundImage: textureUrl("paper-cream") }}
    >
      <div className="mx-auto grid max-w-content gap-7 px-gutter lg:grid-cols-12 lg:gap-8">
        <SectionHeader
          id="faq-title"
          label="תיק 08 · שאלות ותשובות"
          page="09"
          title="שואלים אותי הרבה"
          className="lg:sticky lg:top-(--header-h) lg:col-span-5 lg:self-start lg:pt-6"
        />
        <Unfold className="lg:col-span-7">
          {/* The cabinet body: a kraft carcass the drawers slide out of. */}
          <div className="bg-kraft p-3 shadow-lift-2 md:p-4">
            <Drawer
              items={completeFaq.map((f, i) => ({ id: `faq-${i}`, title: f.q, content: f.a }))}
              headingLevel={3}
              className="bg-paper"
            />
          </div>
        </Unfold>
      </div>
    </section>
  );
}
