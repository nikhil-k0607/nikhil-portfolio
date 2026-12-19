import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
});
test("layout, theme and navigation", async ({ page }, testInfo) => {
  const fits = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  expect(await fits()).toBe(true);
  if (process.env.PREVIEW)
    await page.screenshot({
      path: process.env.PREVIEW + testInfo.project.name + ".png",
      fullPage: true,
    });
  await page.getByLabel("Toggle color theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.waitForLoadState("networkidle");
  if (process.env.PREVIEW)
    await page.screenshot({
      path: process.env.PREVIEW + "light" + testInfo.project.name + ".png",
    });
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) await menu.click();
  await page.locator("nav").getByText("Contact").click();
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.locator("#contact a")).toHaveCount(profile.email ? 3 : 2);
  for (const url of [
    ...(profile.email ? ["mailto:" + profile.email] : []),
    profile.github,
    profile.linkedin,
  ]) {
    await expect(page.locator('#contact a[href="' + url + '"]')).toBeVisible();
  }
});
test("resume actions reflect configuration", async ({ page, request }) => {
  if (!profile.resume) {
    await expect(page.getByRole("link", { name: /resume/i })).toHaveCount(0);
    return;
  }
  const view = page.getByText("View Resume");
  await expect(view).toHaveAttribute("target", "_blank");
  await expect(view).toHaveAttribute("href", profile.resume!);
  const bytes = readFileSync("public" + profile.resume);
  const response = await request.get(profile.resume!);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).equals(bytes)).toBeTruthy();
  const downloading = page.waitForEvent("download");
  await page.getByText("Download Resume").click();
  expect(
    readFileSync(await (await downloading).path()).equals(bytes),
  ).toBeTruthy();
});
test("all project pages and repositories", async ({ page }) => {
  await page.getByText("Explore Projects").click();
  await expect(page.locator("#projects")).toBeInViewport();
  for (const p of projects) {
    await page
      .locator(".card")
      .filter({ hasText: p.title })
      .getByText("View Project")
      .click();
    await expect(page.locator("h1")).toHaveText(p.title);
    await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      p.github!,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByText("All projects").click();
  }
});
