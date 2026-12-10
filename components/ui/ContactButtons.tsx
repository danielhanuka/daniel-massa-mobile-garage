"use client";

import { ButtonBase, type ButtonSize } from "@/components/ui/Button";
import { phoneDisplay, telHref, whatsappHref } from "@/lib/contact";
import { track } from "@/lib/analytics";

/*
 * Call / WhatsApp buttons. Both hide themselves (return null) when the
 * number is missing, and fire an analytics event on click.
 *
 *   <CallButton source="hero" size="lg" showNumber />
 *   <WhatsAppButton source="picker" text={service.whatsappText} />
 */

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------------------------------------------------------------- */
/* Glyphs: cut from paper, not brand logos                           */
/* ---------------------------------------------------------------- */

export function PhoneGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cx("size-5 shrink-0", className)}
    >
      {/* handset, slightly uneven like a scissor cut */}
      <path
        d="M6.3 3.2 9.6 2.8 11.2 7.6 8.9 9.3c1 2.5 3.3 4.8 5.9 5.9l1.8-2.3 4.7 1.6-.5 3.2c-.2 1.5-1.5 2.6-3 2.5C10.2 19.7 4.4 13.9 3.9 6.4c-.1-1.6 1-3 2.4-3.2Z"
        fill="currentColor"
      />
      {/* two call ticks */}
      <path
        d="M14.2 3.6c2.9.5 5.2 2.8 5.8 5.7M13.6 6.7c1.6.3 2.9 1.6 3.3 3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChatGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cx("size-5 shrink-0", className)}
    >
      {/* speech bubble with a cut tail */}
      <path
        d="M4.6 4.2h14.9c.8 0 1.4.6 1.4 1.5v9.4c0 .8-.6 1.5-1.4 1.5h-8.7l-5 3.9 1-3.9H4.6c-.8 0-1.5-.7-1.5-1.5V5.7c0-.9.7-1.5 1.5-1.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle cx="8.3" cy="10.4" r="1.3" fill="currentColor" />
      <circle cx="12" cy="10.4" r="1.3" fill="currentColor" />
      <circle cx="15.7" cy="10.4" r="1.3" fill="currentColor" />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* CallButton                                                        */
/* ---------------------------------------------------------------- */

export type CallButtonProps = {
  /** Analytics source, e.g. "hero", "header", "emergency-bar". */
  source: string;
  size?: ButtonSize;
  /** Show the phone number large under the label. */
  showNumber?: boolean;
  /** Default "חייג עכשיו". */
  label?: string;
  className?: string;
};

export function CallButton({
  source,
  size = "md",
  showNumber = false,
  label = "חייג עכשיו",
  className,
}: CallButtonProps) {
  const href = telHref();
  if (!href) return null;
  const number = showNumber ? phoneDisplay() : null;

  return (
    <ButtonBase
      tone="primary"
      size={size}
      href={href}
      className={className}
      onClick={() => track("call_click", { source })}
    >
      <PhoneGlyph className={size === "lg" ? "size-6" : undefined} />
      {number ? (
        <span className="flex flex-col items-start gap-1 text-start">
          <span className={size === "lg" ? "text-base" : "text-sm"}>{label}</span>
          <span
            dir="ltr"
            className={cx(
              "font-body leading-display font-bold whitespace-nowrap",
              // lg: --text-phone from `sm` up; one step smaller on phones so the
              // button fits 375px inside padded containers without wrapping.
              size === "lg" ? "text-xl sm:text-phone" : "text-xl",
            )}
          >
            {number}
          </span>
        </span>
      ) : (
        <span>{label}</span>
      )}
    </ButtonBase>
  );
}

/* ---------------------------------------------------------------- */
/* WhatsAppButton                                                    */
/* ---------------------------------------------------------------- */

export type WhatsAppButtonProps = {
  source: string;
  /** Prepared message (e.g. service.whatsappText); the location suffix is added. */
  text?: string;
  size?: ButtonSize;
  /** Default "שלח וואטסאפ". */
  label?: string;
  /** solid: dark-green fill (default) · secondary: paper tab · text: underlined link. */
  variant?: "solid" | "secondary" | "text";
  className?: string;
};

export function WhatsAppButton({
  source,
  text,
  size = "md",
  label = "שלח וואטסאפ",
  variant = "solid",
  className,
}: WhatsAppButtonProps) {
  const href = whatsappHref(text);
  if (!href) return null;

  const tone = variant === "solid" ? "whatsapp" : variant;

  return (
    <ButtonBase
      tone={tone}
      size={size}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", { source })}
    >
      <ChatGlyph
        className={cx(size === "lg" && "size-6", variant === "secondary" && "text-whatsapp")}
      />
      <span>{label}</span>
    </ButtonBase>
  );
}
