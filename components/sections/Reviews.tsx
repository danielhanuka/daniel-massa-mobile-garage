import Image from "next/image";
import { present, reviews as allReviews, site, type Review } from "@/lib/content";
import { decor, textureUrl } from "@/lib/media";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";

/*
 * Reviews (task 3.7): notes and receipts pinned on a cork board.
 *
 * Renders NOTHING (no section, no heading) while content/reviews.json is
 * empty. Never add sample reviews. `items` exists only so the layout can be
 * checked with fixture data outside public pages; the home page passes none.
 */

type Tilt = -2 | -1 | 0 | 1 | 2;
const TILTS: Tilt[] = [-1, 2, -2, 1, 0, -1];

function Pushpin({ className }: { className?: string }) {
  return (
    <Image
      src={decor["pushpin-red"].src}
      width={decor["pushpin-red"].width}
      height={decor["pushpin-red"].height}
      alt=""
      sizes="3rem"
      className={[
        "pointer-events-none absolute inset-x-0 -top-5 z-raised mx-auto size-7",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

export function Reviews({ items = allReviews }: { items?: Review[] }) {
  const list = items.filter((r) => present(r.text));
  if (list.length === 0) return null;

  const googleLink = present(site.social.googleReviewLink);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-paper py-9">
      <div className="mx-auto max-w-content px-gutter">
        {/* The board: cork in a dark frame. */}
        <div
          className="relative border-(length:--space-3) border-solid border-ink px-4 pt-8 pb-8 shadow-lift-2 md:px-7"
          style={{ backgroundImage: textureUrl("cork") }}
        >
          {/* Header pinned to the board on a lined notebook sheet. */}
          <div
            className="relative w-fit max-w-full -rotate-tilt-1 bg-paper px-5 pt-6 pb-5 shadow-lift-2 md:px-6"
            style={{ backgroundImage: textureUrl("paper-lined") }}
          >
            <Pushpin />
            <SectionHeader
              id="reviews-title"
              label="תיק 06 · פתקים מלקוחות"
              page="07"
              title="מה אומרים מי שנתקעו"
            />
          </div>

          <PopUp className="mt-8 columns-1 gap-7 md:columns-2 lg:columns-3">
            {list.map((review, i) => (
              <PopUpLayer
                key={`${review.name}-${review.date}-${i}`}
                height={2}
                order={i}
                className="mb-8 break-inside-avoid pt-4"
              >
                <div className="relative">
                  <ReviewNote review={review} tilt={TILTS[i % TILTS.length]} />
                  {review.style === "receipt" && <Pushpin />}
                </div>
              </PopUpLayer>
            ))}
          </PopUp>

          {googleLink && (
            <div
              className="relative ms-auto mt-4 w-fit rotate-tilt-1 bg-white px-5 py-3 shadow-lift-1"
              style={{ backgroundImage: textureUrl("paper-receipt") }}
            >
              <TextLink href={googleLink} target="_blank" rel="noopener noreferrer">
                לכל הביקורות בגוגל
              </TextLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
