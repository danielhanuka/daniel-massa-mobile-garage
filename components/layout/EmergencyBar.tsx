"use client";

import type { ReactNode } from "react";
import { telHref, whatsappHref } from "@/lib/contact";
import { track } from "@/lib/analytics";
import { ChatGlyph, PhoneGlyph } from "@/components/ui/ContactButtons";

/*
 * Mobile emergency bar (task 2.12) + ContactLink, the tracked tel/WhatsApp
 * anchor the layout components share (header phone, footer).
 *
 * The bar is fixed to the bottom below `md`, always visible, 64px
 * (--emergency-bar-h) plus the safe-area inset. Two 56px buttons
 * (--emergency-btn-h): "חייג לדניאל" (volt, the primary action) and
 * "וואטסאפ". Renders nothing when both numbers are missing; a single
 * available action takes the full width.
 */

type ContactLinkProps = {
  kind: "call" | "whatsapp";
  /** Analytics source, e.g. "header", "footer". */
  source: string;
  /** Prepared WhatsApp message (the "אשלח מיקום" suffix is added by whatsappHref). */
  text?: string;
  className?: string;
  children: ReactNode;
};

/** Tracked call / WhatsApp anchor. Returns null when the number is missing. */
export function ContactLink({ kind, source, text, className, children }: ContactLinkProps) {
  const href = kind === "call" ? telHref() : whatsappHref(text);
  if (!href) return null;

  const external = kind === "whatsapp";
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => track(kind === "call" ? "call_click" : "whatsapp_click", { source })}
    >
      {children}
      {external && <span className="sr-only"> (נפתח בלשונית חדשה)</span>}
    </a>
  );
}

const buttonBase =
  "flex h-(--emergency-btn-h) min-w-0 flex-1 items-center justify-center gap-2 rounded-paper rule font-bold text-lg no-underline transition-transform duration-press ease-press active:translate-y-(--press-lift)";

type EmergencyBarProps = {
  /**
   * Styleguide specimen: render in the flow (not fixed, visible at every
   * width) and without the landmark, so the live bar stays the only one.
   */
  specimen?: boolean;
};

export function EmergencyBar({ specimen = false }: EmergencyBarProps) {
  const tel = telHref();
  const whatsapp = whatsappHref();
  if (!tel && !whatsapp) return null;

  const Root = specimen ? "div" : "nav";
  return (
    <Root
      {...(specimen ? {} : { "aria-label": "פעולות חירום" })}
      data-emergency-bar=""
      className={
        specimen
          ? "relative bg-paper-2 px-2"
          : "fixed inset-x-0 bottom-0 z-emergency bg-paper-2 px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
      }
    >
      {/* top edge drawn inside the 64px, so the bar is exactly --emergency-bar-h */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 rule-t" />
      <div className="flex h-emergency items-center gap-2">
        {tel && (
          <a
            href={tel}
            className={`${buttonBase} bg-volt text-ink`}
            onClick={() => track("call_click", { source: "emergency_bar" })}
          >
            <PhoneGlyph />
            חייג לדניאל
          </a>
        )}
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} bg-whatsapp text-white`}
            onClick={() => track("whatsapp_click", { source: "emergency_bar" })}
          >
            <ChatGlyph />
            וואטסאפ
            <span className="sr-only"> (נפתח בלשונית חדשה)</span>
          </a>
        )}
      </div>
    </Root>
  );
}
