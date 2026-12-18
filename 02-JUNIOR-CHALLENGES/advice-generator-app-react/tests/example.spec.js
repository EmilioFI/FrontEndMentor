// @ts-check
import { test, expect } from "@playwright/test";

test("muestra un consejo", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  const advice = page.locator(".advice-text");

  await expect(advice).toHaveText(/.{3,}/);
});
