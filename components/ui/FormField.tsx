import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

/*
 * FormField (task 2.10): one row of a printed form.
 *
 *   <FormField label="שם" name="name" autoComplete="name" required />
 *   <FormField label="טלפון" name="phone" type="tel" required error="המספר נראה חסר. בדוק שוב." />
 *   <FormField as="textarea" label="מה קרה?" name="message" />
 *   <FormField as="select" label="…" name="…"><option …/></FormField>
 *
 * - Label in Miriam Libre (typewriter), optional typed row number.
 * - Required: native `required` + an ink asterisk (hidden from AT, which
 *   already announces "required").
 * - Hint and error are linked with aria-describedby; error sets aria-invalid
 *   and adds a small red ink stamp next to the message.
 * - Focus: a thick petrol underline draws in from the start edge, on top of
 *   the global focus ring.
 * - type="tel": dir="ltr", inputMode="tel", autoComplete="tel", digits sit at
 *   the inline end of the LTR box = the right edge, under the Hebrew label.
 * - Text is --text-base (17px), so iOS does not zoom on focus.
 *
 * Server-safe (no client state). Honeypot below is for the contact form.
 */

type BaseProps = {
  label: ReactNode;
  name: string;
  id?: string;
  /** Short help text under the field. */
  hint?: ReactNode;
  /** Error message; when set the field is marked invalid and stamped. */
  error?: ReactNode;
  /** Typed row number in front of the label, e.g. "01". */
  number?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

type InputFieldProps = BaseProps & { as?: "input" } & Omit<
    InputHTMLAttributes<HTMLInputElement>,
    keyof BaseProps | "children"
  >;
type TextareaFieldProps = BaseProps & { as: "textarea" } & Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    keyof BaseProps | "children"
  >;
type SelectFieldProps = BaseProps & { as: "select"; children: ReactNode } & Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    keyof BaseProps | "children"
  >;

export type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* The control sits on a form line: paper-2 cell, ink baseline. */
const control = cx(
  "peer block w-full min-h-touch rounded-none bg-paper-2 px-3 py-2",
  "font-body text-base leading-body text-ink",
  "rule-b",
  "placeholder:text-ink-soft",
  "aria-invalid:border-b-signal",
  "disabled:cursor-not-allowed disabled:border-dashed disabled:bg-paper disabled:text-ink-soft",
);

/* Small rubber stamp: double ring with an exclamation mark. */
function ErrorStamp() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={cx(
        "size-6 shrink-0 -rotate-tilt-2 fill-none stroke-signal",
        "transition-[opacity,scale] duration-enter ease-paper starting:opacity-0",
        "motion-safe:starting:scale-150",
      )}
    >
      <circle cx="16" cy="16" r="14" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="10.5" strokeWidth="1" strokeDasharray="2 1.5" />
      <path d="M16 9.5 V18" strokeWidth="3" strokeLinecap="square" />
      <rect x="14.5" y="20.5" width="3" height="3" className="fill-signal" stroke="none" />
    </svg>
  );
}

export function FormField(props: FormFieldProps) {
  const autoId = useId();
  const {
    label,
    name,
    id = `${name}-${autoId}`,
    hint,
    error,
    number,
    required = false,
    disabled = false,
    className,
  } = props;

  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const invalid = Boolean(error);

  const common = {
    id,
    name,
    required,
    disabled,
    "aria-invalid": invalid || undefined,
  };

  function describedBy(own?: string) {
    return [own, hintId, errorId].filter(Boolean).join(" ") || undefined;
  }

  let field: ReactNode;
  if (props.as === "textarea") {
    const {
      as: _as,
      label: _l,
      name: _n,
      id: _i,
      hint: _h,
      error: _e,
      number: _num,
      required: _r,
      disabled: _d,
      className: _c,
      rows = 4,
      ...rest
    } = props;
    field = (
      <textarea
        {...rest}
        {...common}
        rows={rows}
        aria-describedby={describedBy(rest["aria-describedby"])}
        className={cx(control, "resize-y")}
      />
    );
  } else if (props.as === "select") {
    const {
      as: _as,
      label: _l,
      name: _n,
      id: _i,
      hint: _h,
      error: _e,
      number: _num,
      required: _r,
      disabled: _d,
      className: _c,
      children,
      ...rest
    } = props;
    field = (
      <>
        <select
          {...rest}
          {...common}
          aria-describedby={describedBy(rest["aria-describedby"])}
          className={cx(control, "cursor-pointer appearance-none pe-8")}
        >
          {children}
        </select>
        {/* chevron (not directional, so not mirrored) */}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className="pointer-events-none absolute inset-y-0 end-3 my-auto size-3 fill-none stroke-ink"
        >
          <path d="M2 4 L6 8 L10 4" strokeWidth="2" strokeLinecap="square" />
        </svg>
      </>
    );
  } else {
    const {
      as: _as,
      label: _l,
      name: _n,
      id: _i,
      hint: _h,
      error: _e,
      number: _num,
      required: _r,
      disabled: _d,
      className: _c,
      type = "text",
      ...rest
    } = props;
    const tel = type === "tel";
    field = (
      <input
        type={type}
        dir={tel ? "ltr" : undefined}
        inputMode={tel ? "tel" : undefined}
        autoComplete={tel ? "tel" : undefined}
        {...rest}
        {...common}
        aria-describedby={describedBy(rest["aria-describedby"])}
        className={cx(control, tel && "text-end tracking-label")}
      />
    );
  }

  return (
    <div className={cx("group/field flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className={cx(
          "flex items-baseline gap-2 font-label text-sm font-bold tracking-label",
          disabled ? "text-ink-soft" : "text-ink",
        )}
      >
        {number && (
          <span aria-hidden className="font-normal text-ink-soft">
            {number}
          </span>
        )}
        <span>{label}</span>
        {required && (
          <span aria-hidden className="text-signal">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {field}
        {/* Focus underline: thick petrol bar that draws in from the start edge. */}
        <span
          aria-hidden
          className={cx(
            "pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-petrol",
            "scale-x-0 ltr:origin-left rtl:origin-right",
            "transition-[scale] duration-hover ease-paper",
            "peer-focus:scale-x-100",
          )}
        />
      </div>

      {hint && (
        <p id={hintId} className="text-sm leading-body text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          className="flex items-center gap-2 text-sm leading-tight font-bold text-signal"
        >
          <ErrorStamp />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/*
 * Honeypot: a decoy text field for spam bots. Invisible, out of the tab
 * order, hidden from assistive tech. The server rejects submissions where it
 * is filled in.
 *
 *   <Honeypot />            // name="website"
 */
export function Honeypot({
  name = "website",
  label = "אתר אינטרנט",
}: {
  name?: string;
  label?: string;
}) {
  const id = `${name}-${useId()}`;
  return (
    <div aria-hidden className="sr-only">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
