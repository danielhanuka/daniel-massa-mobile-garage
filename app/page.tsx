import { Cover } from "@/components/sections/Cover";
import { WhatHappened } from "@/components/sections/WhatHappened";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Story } from "@/components/sections/Story";
import { GalleryWall } from "@/components/sections/GalleryWall";
import { Reviews } from "@/components/sections/Reviews";
import { AreaHours } from "@/components/sections/AreaHours";
import { Faq } from "@/components/sections/Faq";
import { BackCover } from "@/components/sections/BackCover";

// Home page: ten "spreads" of the garage binder (docs/03-site-structure.md).
export default function HomePage() {
  return (
    <>
      <Cover />
      <WhatHappened />
      <Services />
      <HowItWorks />
      <Story />
      <GalleryWall />
      <Reviews />
      <AreaHours />
      <Faq />
      <BackCover />
    </>
  );
}
