/*
 * Analytics events (stub). Vercel Analytics is wired in phase 6 (task 6.4);
 * until then track() is a safe no-op, so components can call it already.
 *
 *   track("call_click", { source: "hero" });
 *   track("whatsapp_click", { source: "picker", service: "battery" });
 */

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
    // Phase 6: forward to @vercel/analytics `track(event, props)` here.
  } catch {
    // Analytics must never break a call or WhatsApp click.
  }
}
