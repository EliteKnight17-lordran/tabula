import { expect, test } from "@playwright/test";

test("home page introduces Tabula and its first milestone", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Tabula" })).toBeVisible();
  await expect(page.getByText("Milestone 1")).toBeVisible();
});
