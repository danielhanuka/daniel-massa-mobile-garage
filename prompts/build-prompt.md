# פרומפט בנייה

להדבקה בכלי בנייה (Claude Code, Codex וכו') כשהתיקייה הזו פתוחה. הפרומפט באנגלית כי כך הכלים עובדים טוב יותר; האתר עצמו בעברית.

---

```
You are building a website from the plan in this folder. Read these files first, in order:
README.md, docs/01-brief.md, docs/02-design-direction.md, docs/03-site-structure.md,
docs/04-copy-he.md, docs/06-tech-spec.md, tasks/TASKS.md. Use design/tokens.css and content/*.json as given.

PROJECT
Build a multi-page business site for Daniel's roadside assistance and mobile garage service:
a certified, third-generation mechanic ("born in a garage") who comes to the customer and fixes
the car on the spot. Services: batteries and jump starts (cars and motorcycles), mobile garage,
puncture repair, wheel change, fault diagnostics, electrical faults, immobilizer keypad removal,
wrong-fuel drain, roadside rescue.
Sections (home): cover/hero, "what happened?" fault picker, services, how it works, the story,
gallery wall, customer reviews, service area and hours, FAQ, back cover CTA.
Pages: /services, /services/[slug], /gallery, /about, /contact, /accessibility, /privacy, 404.
Language: Hebrew, RTL.
Stack: Next.js (App Router, TypeScript) + Tailwind CSS + Motion, content from JSON, deployed on Vercel.

THE ONE GOAL
Most visitors are stuck at the roadside on a phone. Every screen must let them call or WhatsApp
Daniel in one tap. On mobile a fixed bottom bar with "call" and "WhatsApp" is always visible.
WhatsApp links carry a prefilled message per fault type (content/services.json, whatsappText).

STYLE: PAPER UNIVERSE, RETRO GARAGE EDITION

Concept: the site is the garage's old job binder: a ring binder with index tabs, holding job
cards, taped-in photographs, service stickers and handwritten customer notes collected over
three generations. Draw on pop-up books, collage and paper art. Every screen is assembled from
material layers that imitate real physical depth.

Materiality: cream cardstock, kraft paper, receipt paper, engineering graph paper. Hand-cut
black-and-white photographs with a thin white edge and a halftone print screen, combined with
flat colour paper shapes and full-colour photographs laid on top. Masking tape, round stickers,
ink stamps, punched holes. Soft layered shadows show how far each sheet floats above the one below.

Palette (flat, solid, no gradients): paper #F6EFE0, paper-2 #EADFC8, kraft #C8A67A, ink #1B1A18,
ink-soft #4A453E, signal red #C9371F, volt yellow #F2B91E, petrol blue #1F4E79, mint #9CC9B0.
Volt yellow is reserved for the primary action (call). White text only on signal, petrol or ink.

Typography (Google Fonts, Hebrew subsets): Karantina for huge condensed poster headlines that may
be cropped by the page edge; Heebo for body and UI; Frank Ruhl Libre for quotes and the story;
Miriam Libre for labels, job numbers and form captions. Magazine system: section labels
("תיק 03"), page numbers, pull quotes. Phone numbers large, Heebo 700, dir="ltr".

Interface: navigation is a set of index tabs sticking out of the page edge (right side in RTL).
Service cards are job cards with a number, checkboxes and a punched corner. Photos sit in taped
frames or die-cut windows. Reviews are pinned notes and receipts. The primary button is a yellow
sticker with a thick ink border and hard shadow that lifts on hover and presses flat on click.
Corners are square or 2px, like paper; stickers are fully round.

Motion: crisp and slightly springy, like stiff paper. Sections unfold on real hinges (CSS 3D
transforms), pop-up layers rise as a section enters the viewport, layers lift on hover. Tapping
a black-and-white photo reveals its colour version through a clip-path wipe.

Scroll: turning through a pop-up book; each section is a spread, layers move in parallax by height.

Imagery: Daniel's real photographs and short muted video loops (3 to 6 seconds, MP4/WebM, never
real GIFs) inside die-cut windows; paper-cut illustrations for icons and the area map.

Avoid: glossy or glass effects, blurred gradients, shadows that ignore the layer order, more than
five layers on one screen, text placed directly on a photograph, video on the first screen.

BASE RULES
1. The art direction is the interface. Typography, buttons, layout, transitions, animation and
   scroll behaviour must all express the style. Do not build a standard template and place
   artistic images behind it.
2. Avoid generic AI-site defaults: no centred hero with a gradient blob, no three identical
   feature cards, no purple-to-blue gradients, no stock icon grids, no default system fonts,
   no uniform rounded corners on everything.
3. Design tokens are defined in design/tokens.css. Every component must use the tokens.
4. Build the component library before assembling pages (see tasks/TASKS.md, phase 2), on an
   internal /styleguide page: navigation, buttons (primary, secondary, text), links, cards,
   form fields, section headers, image frames, footer. Include hover, focus, active and
   disabled states.
5. Motion: one motion language, reused. Animate only transform, opacity, clip-path and filter.
   Respect prefers-reduced-motion with a calm static version of every effect.
6. Responsive: mobile first. The style must survive on a 375px screen; simplify heavy effects
   on mobile instead of removing the character.
7. Accessibility: WCAG 2.1 AA contrast, visible keyboard focus in the style, semantic HTML,
   alt text, touch targets of at least 44px, navigation that is always findable.
8. Performance: lazy-load media, modern image formats, light first screen (LCP under 2s on 4G).
9. Attention: each screen has one focal point and one primary action.
10. Imagery: use the files in media/; where a slot is empty, render a labelled paper placeholder
    of the right size, never a stock photo. Image prompts are in docs/05-media-plan.md.
11. RTL: mirror layout, motion direction and icon direction; use logical CSS properties only.
12. Use the real Hebrew copy from docs/04-copy-he.md. No lorem ipsum. Never invent customer
    reviews: the reviews section stays hidden while content/reviews.json is empty. Fields marked
    "[למלא" in content/site.json are missing data: hide the element or show a dev-only warning,
    never ship the placeholder text.

HOW TO WORK
Follow tasks/TASKS.md phase by phase and tick each task when done. Start with phase 1, stop
after phase 2 and show me /styleguide before building pages.
```
