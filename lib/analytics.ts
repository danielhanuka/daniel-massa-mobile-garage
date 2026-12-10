/*
 * Analytics events, sent to Vercel Analytics (cookieless, aggregate).
 * <Analytics /> is mounted in app/layout.tsx.
 *
 *   track("call_click", { source: "hero" });
 *   track("whatsapp_click", { source: "picker", service: "battery" });
 */

import { track as vercelTrack } from "@vercel/analytics";

export type AnalyticsEvent = "call_click" | "whatsapp_click" | "form_submit";

export type AnalyticsProps = {
  /** Which section/component fired the event, e.g. "hero", "emergency-bar". */
  source: string;
  [key: string]: string | number | boolean | null | undefined;
};

export function track(event: AnalyticsEvent, props: AnalyticsProps): void {
  try {
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", event, props);
    }
    const clean: Record<string, string | number | boolean | null> = {};
    for (const [k, v] of Object.entries(props)) if (v !== undefined) clean[k] = v;
    vercelTrack(event, clean);
  } catch {
    // Analytics must never break a call or WhatsApp click.
  }
}
