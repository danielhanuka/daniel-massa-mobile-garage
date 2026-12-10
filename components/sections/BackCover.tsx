import Image from "next/image";
import { decor, textureUrl } from "@/lib/media";
import { phoneDisplay, telHref } from "@/lib/contact";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

/*
 * Back cover (task 3.10): the petrol-blue back of the binder. A headline
 * cropped by the page edge, the phone number set huge on a paper label, the
 * call (the only yellow) and WhatsApp buttons, and a service sticker
 * lettered in HTML: "הטיפול הבא: כשתצטרך".
 *
 * Without a phone number the whole cover is pointless, so it renders nothing.
 */

export function BackCover() {
  const phone = phoneDisplay();
  if (!phone || !telHref()) return null;
  const sticker = decor["sticker-service"];

  return (
    <section
      id="back-cover"
      aria-labelledby="back-cover-title"
      className="relative overflow-hidden bg-petrol pt-9 pb-10 text-white"
    >
      <div className="relative mx-auto max-w-content px-gutter">
        <h2
          id="back-cover-title"
          className="-me-9 font-display text-hero leading-display font-bold text-balance text-white lg:-me-10"
        >
          שמור את המספר. יום אחד תודה לי.
        </h2>

        <PopUp className="relative mt-8 grid items-end gap-8 lg:grid-cols-12">
          {/* Paper label with the number. */}
          <PopUpLayer height={2} order={0} className="lg:col-span-7">
            <div
              className="relative bg-paper px-5 pt-5 pb-6 text-ink shadow-lift-3 md:px-7 lg:-rotate-tilt-1"
              style={{ backgroundImage: textureUrl("paper-cream") }}
            >
              <p className="font-label text-xs tracking-label text-ink-soft">טלפון</p>
              <p
                dir="ltr"
                className="mt-2 text-end font-display text-3xl leading-display font-bold text-ink md:text-hero"
              >
                {phone}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CallButton source="back-cover" size="lg" />
                <WhatsAppButton source="back-cover" size="lg" label="וואטסאפ" />
              </div>
            </div>
          </PopUpLayer>

          {/* The service sticker, lettered in HTML on its blank areas. */}
          <PopUpLayer height={3} order={1} className="w-full lg:col-span-5">
            <div className="relative mx-auto w-4/5 max-w-(--measure) rotate-tilt-2 lg:w-full">
              <Image
                src={sticker.src}
                width={sticker.width}
                height={sticker.height}
                alt=""
                sizes="(min-width: 40rem) 24rem, 80vw"
                className="block h-auto w-full"
              />
              {/* red band: the top ~30% of the sticker */}
              <p className="absolute inset-x-0 top-0 flex h-1/3 items-center justify-center px-6 font-label text-sm font-bold tracking-label text-white sm:text-lg">
                הטיפול הבא:
              </p>
              {/* lined area */}
              <p className="absolute inset-x-0 top-1/2 flex items-center justify-center px-6 font-display text-2xl leading-display font-bold text-ink">
                כשתצטרך
              </p>
            </div>
          </PopUpLayer>
        </PopUp>
      </div>
    </section>
  );
}
