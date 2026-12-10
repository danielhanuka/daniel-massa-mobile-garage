import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home page smoke", () => {
  test("loads in Hebrew RTL with a skip link and no axe violations", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBe(true);

    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", "he");
    await expect(html).toHaveAttribute("dir", "rtl");

    // Skip link is the first tab stop and targets <main id="main">.
    const skip = page.getByRole("link", { name: "דלג לתוכן" });
    await expect(skip).toHaveAttribute("href", "#main");
    await expect(page.locator("main#main")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // No "[למלא" placeholder may ever reach the user.
    expect(await page.content()).not.toContain("[למלא");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
