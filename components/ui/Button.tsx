import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { HandUnderline } from "@/components/ui/TextLink";

/*
 * Button (task 2.1). Renders a next/link for internal hrefs ("/…", "#…"),
 * a plain <a> for external ones (tel:, https:, wa.me) and a <button> without
 * href.
 *
 *   primary   — yellow sticker, thick ink border, hard ink shadow. The ONE
 *               volt element on a screen. Hover lifts by --press-lift, active
 *               presses flat onto the page (the shadow disappears).
 *   secondary — paper tab with an ink border, hover fills --paper-2.
 *   text      — link text with a hand-drawn underline that redraws on hover.
 *
 * Only transform / opacity / clip-path animate: the hard shadow is a separate
 * ink sheet under the face, so lifting/pressing the face moves the "shadow".
 */

export type ButtonVariant = "primary" | "secondary" | "text";
export type ButtonSize = "md" | "lg";

/** Internal tones; `whatsapp` is used by WhatsAppButton only. */
export type ButtonTone = ButtonVariant | "whatsapp";

type OwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & { href?: undefined };
type AsLink = OwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof OwnProps | "href"> & {
    href: string;
  };

export type ButtonProps = AsButton | AsLink;

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

/* ---------------------------------------------------------------- */
/* Class recipes                                                     */
/* ---------------------------------------------------------------- */

const root =
  "group relative isolate inline-flex max-w-full shrink-0 select-none items-stretch align-middle no-underline rounded-paper";

const sizeFace: Record<ButtonSize, string> = {
  md: "min-h-touch px-5 py-2 text-base",
  // Narrower side padding below `sm` so a large button (e.g. CallButton with
  // the number) fits a 375px screen inside a padded sheet.
  lg: "min-h-(--emergency-btn-h) px-4 py-3 text-lg sm:px-6",
};

/** The face that moves. Shared transform transition, press timing. */
const faceBase =
  "relative flex w-full items-center justify-center rounded-paper font-bold leading-tight transition-transform duration-hover ease-paper motion-reduce:transition-none";

const tones: Record<Exclude<ButtonTone, "text">, { face: string; disabledFace: string }> = {
  primary: {
    face: "rule-thick bg-volt text-ink group-hover:-translate-x-(--press-lift) group-hover:-translate-y-(--press-lift) group-active:translate-x-1 group-active:translate-y-1 group-active:duration-press group-active:ease-press",
    disabledFace: "rule-dashed bg-paper-2 text-ink-soft",
  },
  whatsapp: {
    face: "rule-thick bg-whatsapp text-white group-hover:-translate-y-(--press-lift) group-active:translate-y-px group-active:duration-press group-active:ease-press",
    disabledFace: "rule-dashed bg-paper-2 text-ink-soft",
  },
  secondary: {
    face: "rule bg-paper text-ink group-active:translate-y-px group-active:duration-press group-active:ease-press",
    disabledFace: "rule-dashed bg-paper text-ink-soft",
  },
};

/* ---------------------------------------------------------------- */
/* Base                                                              */
/* ---------------------------------------------------------------- */

type BaseProps = (Omit<AsButton, "variant"> | Omit<AsLink, "variant">) & { tone: ButtonTone };

/**
 * Shared renderer. Use `Button` in pages; `ButtonBase` exists so
 * ContactButtons can reuse the mechanics with the WhatsApp tone.
 */
export function ButtonBase(props: BaseProps) {
  const { tone, size = "md", disabled = false, className, children, ...rest } = props;

  let classes: string;
  let inner: ReactNode;

  if (tone === "text") {
    classes = cx(
      "group relative inline-flex min-h-touch items-center gap-2 font-bold text-link no-underline",
      size === "lg" ? "text-lg" : "text-base",
      disabled && "cursor-not-allowed text-ink-soft",
      className,
    );
    inner = (
      <span className="relative inline-flex items-center gap-2 pb-1">
        {children}
        {!disabled && <HandUnderline />}
      </span>
    );
  } else {
    const t = tones[tone];
    classes = cx(root, disabled && "cursor-not-allowed", className);
    inner = (
      <>
        {/* hard sticker shadow: an ink sheet the face lifts off / presses onto */}
        {tone === "primary" && !disabled && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-1 translate-x-1 translate-y-1 rounded-paper bg-ink"
          />
        )}
        {/* soft one-sheet lift for whatsapp / secondary */}
        {tone !== "primary" && !disabled && (
          <span aria-hidden="true" className="absolute inset-0 -z-1 rounded-paper shadow-lift-1" />
        )}
        <span
          className={cx(
            faceBase,
            sizeFace[size],
            disabled ? t.disabledFace : t.face,
            disabled && "opacity-80",
          )}
        >
          {/* secondary hover fill (opacity only) */}
          {tone === "secondary" && !disabled && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-paper bg-paper-2 opacity-0 transition-opacity duration-hover group-hover:opacity-100"
            />
          )}
          <span
            className={cx(
              "relative inline-flex items-center justify-center text-center",
              size === "lg" ? "gap-2 sm:gap-3" : "gap-2",
            )}
          >
            {children}
          </span>
        </span>
      </>
    );
  }

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as AsLink;
    if (disabled) {
      // A disabled link is not a link: render inert text with the same look.
      return (
        <span className={classes} aria-disabled="true" role="link">
          {inner}
        </span>
      );
    }
    if (isInternal(href)) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {inner}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorRest}>
        {inner}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<AsButton, keyof OwnProps>;
  return (
    <button type={type} disabled={disabled} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
}

export function Button({ variant = "secondary", ...props }: ButtonProps) {
  return <ButtonBase tone={variant} {...props} />;
}
