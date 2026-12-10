import type { Metadata } from "next";
import { BasicsSection } from "./_sections/basics";
import { MediaSection } from "./_sections/media";
import { InteractiveSection } from "./_sections/interactive";
import { LayoutSection } from "./_sections/layout";

export const metadata: Metadata = {
  title: "ספריית רכיבים",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return (
    <div className="mx-auto flex max-w-content flex-col gap-9 px-gutter py-8">
      <h1 className="font-display text-3xl leading-display">ספריית רכיבים</h1>
      <BasicsSection />
      <MediaSection />
      <InteractiveSection />
      <LayoutSection />
    </div>
  );
}
