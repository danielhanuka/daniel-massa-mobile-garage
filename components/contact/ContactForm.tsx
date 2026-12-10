"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { FormField, Honeypot } from "@/components/ui/FormField";
import { ChatGlyph } from "@/components/ui/ContactButtons";
import { ButtonBase } from "@/components/ui/Button";
import { phoneDisplay, whatsappHref } from "@/lib/contact";
import { present, site } from "@/lib/content";
import { track } from "@/lib/analytics";
import { decor } from "@/lib/media";

/*
 * Contact form (task 4.6). Decision (docs/08): no server, nothing stored.
 * Submit validates in the browser, focuses the first invalid field, then
 * opens WhatsApp with the details as the prepared message.
 */

type Field = "name" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;

const ORDER: Field[] = ["name", "phone", "message"];

const MESSAGES: Record<Field, string> = {
  name: "חסר שם. איך לפנות אליך?",
  phone: "המספר נראה חסר. בדוק שוב.",
  message: "ספר לי בשתי מילים מה קורה.",
};

function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 12;
}

function validate(data: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = MESSAGES.name;
  if (!validPhone(data.phone)) errors.phone = MESSAGES.phone;
  if (!data.message.trim()) errors.message = MESSAGES.message;
  return errors;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const owner = present(site.owner);
  const phone = phoneDisplay();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const get = (name: string) =>
      String((form.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "");

    // Honeypot filled: a bot. Pretend all is well, do nothing.
    if (get("website")) {
      setStatus("sent");
      return;
    }

    const data = { name: get("name"), phone: get("phone"), message: get("message") };
    const found = validate(data);
    setErrors(found);
    const first = ORDER.find((f) => found[f]);
    if (first) {
      setStatus("idle");
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const greeting = owner ? `שלום ${owner}, ` : "שלום, ";
    const text = `${greeting}אני ${data.name.trim()}. טלפון: ${data.phone.trim()}. מה קרה: ${data.message.trim()}`;
    const href = whatsappHref(text);
    if (!href) {
      setStatus("failed");
      return;
    }
    track("form_submit", { source: "contact" });
    const win = window.open(href, "_blank");
    if (win) win.opener = null;
    else window.location.href = href;
    setStatus("sent");
  };

  const clear = (field: Field) => {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const stamp = decor["stamp-rect"];

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby="contact-form-note"
      className="flex flex-col gap-6"
    >
      <p id="contact-form-note" className="max-w-measure text-sm leading-body text-ink-soft">
        הפרטים נפתחים כהודעה מוכנה בוואטסאפ. שום דבר לא נשמר באתר.
      </p>
      <FormField
        number="01"
        label="שם"
        name="name"
        autoComplete="name"
        required
        error={errors.name}
        onInput={() => clear("name")}
      />
      <FormField
        number="02"
        label="טלפון"
        name="phone"
        type="tel"
        required
        error={errors.phone}
        onInput={() => clear("phone")}
      />
      <FormField
        as="textarea"
        number="03"
        label="מה קרה?"
        name="message"
        rows={3}
        required
        error={errors.message}
        onInput={() => clear("message")}
      />
      <Honeypot />

      <div className="flex flex-wrap items-center gap-5">
        <ButtonBase tone="whatsapp" type="submit">
          <ChatGlyph />
          <span>שלח לדניאל</span>
        </ButtonBase>

        <div role="status" className="min-h-touch">
          {status === "sent" && (
            <span className="relative inline-grid w-10 -rotate-tilt-2 place-items-center transition-[scale,opacity] duration-enter ease-paper starting:opacity-0 motion-safe:starting:scale-125">
              <Image
                src={stamp.src}
                width={stamp.width}
                height={stamp.height}
                sizes="8rem"
                alt=""
                className="col-start-1 row-start-1 h-auto w-full"
              />
              <span className="col-start-1 row-start-1 font-display text-xl leading-display font-bold text-signal">
                נפתח בוואטסאפ
              </span>
            </span>
          )}
          {status === "failed" && (
            <p className="text-sm font-bold text-signal">
              ההודעה לא נשלחה. נסה שוב או חייג
              {phone && (
                <>
                  : <span dir="ltr">{phone}</span>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
