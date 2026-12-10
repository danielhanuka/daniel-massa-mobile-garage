import { expect, test } from "@playwright/test";
import reviews from "../content/reviews.json";

/*
 * Global layout: Header, NavDrawer, Footer, EmergencyBar (tasks 2.11, 2.12).
 * Runs against the production build, where the real number from site.json
 * is used (the dev placeholder is off).
 */

test.describe("emergency bar (mobile)", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("is fixed at the bottom with valid call and WhatsApp links", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByRole("navigation", { name: "פעולות חירום" });
    await expect(bar).toBeVisible();

    const call = bar.getByRole("link", { name: /חייג/ });
    await expect(call).toHaveAttribute("href", /^tel:\+\d{8,15}$/);
    const whatsapp = bar.getByRole("link", { name: /וואטסאפ/ });
    await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/\d{8,15}/);
    await expect(whatsapp).toHaveAttribute("rel", /noopener/);

    // Both buttons are at least 44px tall and the bar sits on the bottom edge.
    for (const link of [call, whatsapp]) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    const viewport = page.viewportSize()!;
    const barBox = await bar.boundingBox();
    expect(Math.round(barBox!.y + barBox!.height)).toBe(viewport.height);

    // Scrolled to the very end, the bar does not cover the footer's last line.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const last = page.locator("footer p").last();
    const lastBox = await last.boundingBox();
    const barNow = await bar.boundingBox();
    expect(lastBox!.y + lastBox!.height).toBeLessThanOrEqual(barNow!.y);
  });

  test("menu opens the drawer; Esc closes it and focus returns", async ({ page }) => {
    // Wait for hydration: the menu button only works once its handler is attached.
    await page.goto("/", { waitUntil: "networkidle" });
    const menu = page.getByRole("button", { name: "תפריט" });
    await expect(menu).toBeVisible();
    await expect(menu).toHaveAttribute("aria-expanded", "false");

    await menu.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.getByRole("link", { name: /שירותים/ })).toBeVisible();
    // Focus moved into the dialog.
    expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  });

  test("drawer closes on navigation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "תפריט" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("link", { name: /קשר/ }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(dialog).toBeHidden();
  });
});

test.describe("header (desktop)", () => {
  test.skip(({ isMobile }) => !!isMobile, "desktop only");

  test("shows the index-tab nav and the phone number", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "ראשי" });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole("link", { name: /שירותים/ })).toHaveAttribute("href", "/services");
    if (reviews.length === 0) {
      await expect(nav.getByRole("link", { name: /ביקורות/ })).toHaveCount(0);
    }

    const phone = page.getByRole("banner").getByRole("link", { name: /חייג עכשיו/ });
    await expect(phone).toBeVisible();
    await expect(phone).toHaveAttribute("href", /^tel:\+\d{8,15}$/);
    await expect(phone.locator('[dir="ltr"]')).toBeVisible();

    await expect(page.getByRole("button", { name: "תפריט" })).toBeHidden();
    await expect(page.getByRole("navigation", { name: "פעולות חירום" })).toBeHidden();
  });

  test("marks the active tab with aria-current", async ({ page }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });
    const nav = page.getByRole("navigation", { name: "ראשי" });
    await expect(nav.getByRole("link", { name: /קשר/ })).toHaveAttribute("aria-current", "page");
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  });
});

test.describe("footer", () => {
  test("has accessibility and privacy links and no placeholders", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("link", { name: "הצהרת נגישות" })).toHaveAttribute(
      "href",
      "/accessibility",
    );
    await expect(footer.getByRole("link", { name: "מדיניות פרטיות" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(await footer.innerHTML()).not.toContain("[למלא");

    // External social links open safely in a new tab.
    const external = footer.locator('a[target="_blank"]');
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
