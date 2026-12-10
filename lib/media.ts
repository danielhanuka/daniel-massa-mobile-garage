/**
 * Manifest of the media files that exist under public/media.
 * Generated from the files Daniel supplied. Reference images ONLY through this
 * manifest (never a hand-typed path) so a missing file is a type error, not a 404.
 *
 * - illustrations / decor: paper-cut artwork with transparent background (WebP).
 * - photos: generic mood photographs (hands at work, no faces). TEMPORARY stand-ins
 *   until real photos of Daniel arrive; show them black-and-white with halftone.
 * - textures: small seamless tiles for CSS backgrounds.
 */

export type MediaAsset = { src: string; width: number; height: number };

export const illustrations = {
  "404-fuel-gauge": { src: "/media/illustrations/404-fuel-gauge.webp", width: 1024, height: 768 },
  "about-certificates": {
    src: "/media/illustrations/about-certificates.webp",
    width: 1024,
    height: 768,
  },
  "area-map": { src: "/media/illustrations/area-map.webp", width: 1600, height: 1200 },
  "og-background": { src: "/media/illustrations/og-background.jpg", width: 1200, height: 630 },
  "picker-other": { src: "/media/illustrations/picker-other.webp", width: 1024, height: 1024 },
  "placeholder-car": { src: "/media/illustrations/placeholder-car.webp", width: 1024, height: 768 },
  "placeholder-motorcycle": {
    src: "/media/illustrations/placeholder-motorcycle.webp",
    width: 1024,
    height: 768,
  },
  "service-battery": {
    src: "/media/illustrations/service-battery.webp",
    width: 1024,
    height: 1024,
  },
  "service-diagnostics": {
    src: "/media/illustrations/service-diagnostics.webp",
    width: 1024,
    height: 1024,
  },
  "service-electrical": {
    src: "/media/illustrations/service-electrical.webp",
    width: 1024,
    height: 1024,
  },
  "service-immobilizer": {
    src: "/media/illustrations/service-immobilizer.webp",
    width: 1024,
    height: 1024,
  },
  "service-mobile-garage": {
    src: "/media/illustrations/service-mobile-garage.webp",
    width: 1024,
    height: 1024,
  },
  "service-puncture": {
    src: "/media/illustrations/service-puncture.webp",
    width: 1024,
    height: 1024,
  },
  "service-roadside-rescue": {
    src: "/media/illustrations/service-roadside-rescue.webp",
    width: 1024,
    height: 1024,
  },
  "service-wheel-change": {
    src: "/media/illustrations/service-wheel-change.webp",
    width: 1024,
    height: 1024,
  },
  "service-wrong-fuel": {
    src: "/media/illustrations/service-wrong-fuel.webp",
    width: 1024,
    height: 1024,
  },
  "step-1-call": { src: "/media/illustrations/step-1-call.webp", width: 800, height: 800 },
  "step-2-location": { src: "/media/illustrations/step-2-location.webp", width: 800, height: 800 },
  "step-3-fix": { src: "/media/illustrations/step-3-fix.webp", width: 800, height: 800 },
  "story-garage": { src: "/media/illustrations/story-garage.webp", width: 1024, height: 768 },
} as const satisfies Record<string, MediaAsset>;

export const decor = {
  "hand-line": { src: "/media/decor/hand-line.webp", width: 1024, height: 192 },
  "map-pin": { src: "/media/decor/map-pin.webp", width: 300, height: 400 },
  paperclip: { src: "/media/decor/paperclip.webp", width: 300, height: 500 },
  "photo-corner": { src: "/media/decor/photo-corner.webp", width: 300, height: 300 },
  "pushpin-red": { src: "/media/decor/pushpin-red.webp", width: 300, height: 300 },
  "stamp-rect": { src: "/media/decor/stamp-rect.webp", width: 900, height: 400 },
  "stamp-ring": { src: "/media/decor/stamp-ring.webp", width: 800, height: 800 },
  "sticker-certified": { src: "/media/decor/sticker-certified.webp", width: 1024, height: 1024 },
  "sticker-service": { src: "/media/decor/sticker-service.webp", width: 1024, height: 731 },
  "sticker-third-generation": {
    src: "/media/decor/sticker-third-generation.webp",
    width: 1024,
    height: 1024,
  },
  "tape-01": { src: "/media/decor/tape-01.webp", width: 600, height: 200 },
  "tape-02": { src: "/media/decor/tape-02.webp", width: 600, height: 200 },
  "tape-03": { src: "/media/decor/tape-03.webp", width: 600, height: 200 },
} as const satisfies Record<string, MediaAsset>;

export const photos = {
  "hero-work": { src: "/media/photos-bw/hero-work.jpg", width: 1600, height: 2000 },
  "service-battery": { src: "/media/photos-bw/service-battery.jpg", width: 1600, height: 1200 },
  "service-diagnostics": {
    src: "/media/photos-bw/service-diagnostics.jpg",
    width: 1600,
    height: 1200,
  },
  "service-electrical": {
    src: "/media/photos-bw/service-electrical.jpg",
    width: 1600,
    height: 1200,
  },
  "service-immobilizer": {
    src: "/media/photos-bw/service-immobilizer.jpg",
    width: 1600,
    height: 1200,
  },
  "service-mobile-garage": {
    src: "/media/photos-bw/service-mobile-garage.jpg",
    width: 1600,
    height: 1200,
  },
  "service-puncture": { src: "/media/photos-bw/service-puncture.jpg", width: 1600, height: 1200 },
  "service-roadside-rescue": {
    src: "/media/photos-bw/service-roadside-rescue.jpg",
    width: 1600,
    height: 1200,
  },
  "service-wheel-change": {
    src: "/media/photos-bw/service-wheel-change.jpg",
    width: 1600,
    height: 1200,
  },
  "service-wrong-fuel": {
    src: "/media/photos-bw/service-wrong-fuel.jpg",
    width: 1600,
    height: 1200,
  },
  "tools-flatlay": { src: "/media/photos-bw/tools-flatlay.jpg", width: 1600, height: 1040 },
} as const satisfies Record<string, MediaAsset>;

export const textures = {
  cork: { src: "/media/textures/cork.webp", width: 512, height: 512 },
  "halftone-dots": { src: "/media/textures/halftone-dots.webp", width: 256, height: 256 },
  "paper-album": { src: "/media/textures/paper-album.webp", width: 512, height: 512 },
  "paper-cream": { src: "/media/textures/paper-cream.webp", width: 512, height: 512 },
  "paper-graph": { src: "/media/textures/paper-graph.webp", width: 512, height: 512 },
  "paper-kraft": { src: "/media/textures/paper-kraft.webp", width: 512, height: 512 },
  "paper-lined": { src: "/media/textures/paper-lined.webp", width: 512, height: 512 },
  "paper-receipt": { src: "/media/textures/paper-receipt.webp", width: 512, height: 512 },
} as const satisfies Record<string, MediaAsset>;

/** CSS `url(...)` value for a texture tile, for use in inline `style={{ backgroundImage }}`. */
export function textureUrl(name: keyof typeof textures): string {
  return `url(${textures[name].src})`;
}
