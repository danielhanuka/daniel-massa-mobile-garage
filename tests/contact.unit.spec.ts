import { expect, test } from "@playwright/test";
import { isMissing, present, site } from "@/lib/content";
import { DEV_PLACEHOLDER_CONTACT, phoneDisplay, telHref, whatsappHref } from "@/lib/contact";

/* Node-only checks of lib/content.ts and lib/contact.ts (no browser). */

const FLAG = "NEXT_PUBLIC_DEV_PLACEHOLDER_CONTACT";

test.describe("missing-data helpers", () => {
  test("isMissing / present", () => {
    expect(isMissing("[למלא: טלפון]")).toBe(true);
    expect(isMissing("  [למלא")).toBe(true);
    expect(isMissing("")).toBe(true);
    expect(isMissing("   ")).toBe(true);
    expect(isMissing(null)).toBe(true);
    expect(isMissing(undefined)).toBe(true);
    expect(isMissing("דניאל")).toBe(false);
    expect(present("[למלא: שם]")).toBeNull();
    expect(present(" דניאל ")).toBe("דניאל");
  });
});

test.describe("contact links", () => {
  const original = process.env[FLAG];
  test.afterEach(() => {
    if (original === undefined) delete process.env[FLAG];
    else process.env[FLAG] = original;
  });

  test("return null while site.json has no real number and the dev flag is off", () => {
    test.skip(!isMissing(site.phoneE164), "site.json already has a real number");
    delete process.env[FLAG];
    expect(telHref()).toBeNull();
    expect(phoneDisplay()).toBeNull();
    expect(whatsappHref("היי")).toBeNull();
  });

  test("dev placeholder flag yields the fake number", () => {
    test.skip(!isMissing(site.phoneE164), "site.json already has a real number");
    process.env[FLAG] = "1";
    expect(telHref()).toBe(`tel:${DEV_PLACEHOLDER_CONTACT.phoneE164}`);
    expect(phoneDisplay()).toBe(DEV_PLACEHOLDER_CONTACT.phoneDisplay);
    expect(whatsappHref()).toBe(`https://wa.me/${DEV_PLACEHOLDER_CONTACT.whatsappE164}`);
  });

  test("real numbers from site.json win over the dev placeholder", () => {
    test.skip(isMissing(site.phoneE164), "site.json has no real number yet");
    process.env[FLAG] = "1";
    expect(telHref()).toBe(`tel:${site.phoneE164.replace(/[^\d+]/g, "")}`);
    expect(phoneDisplay()).toBe(site.phoneDisplay);
    delete process.env[FLAG];
    expect(telHref()).not.toBeNull();
  });

  test("WhatsApp text gets the suffix and is URL-encoded", () => {
    process.env[FLAG] = "1";
    const href = whatsappHref("היי דניאל, יש לי פנצ'ר.");
    expect(href).not.toBeNull();
    const url = new URL(href!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toMatch(/^\/\d{8,15}$/);
    expect(url.searchParams.get("text")).toBe(`היי דניאל, יש לי פנצ'ר. ${site.whatsappSuffix}`);
    expect(href).not.toContain(" ");
  });
});
