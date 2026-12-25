import {expect, test} from "@playwright/test";

test("builds a role-specific assessment and switches candidate view", async ({page}) => {
  await page.goto("/");
  await page.getByLabel("Role title").fill("Lifecycle Marketing Lead");
  await page.getByLabel("Job description").fill("We need a lifecycle marketing lead who can diagnose activation gaps, interview customers, design measurable messaging experiments, collaborate with product and sales, manage channel tradeoffs, write clearly, and explain what to stop doing when data is incomplete.");
  await page.getByRole("button", {name: "Generate assessment"}).click();
  await expect(page.getByRole("heading", {name: /Lifecycle Marketing Lead: judgment/})).toBeVisible();
  await expect(page.getByRole("status")).toContainText("No external AI");
  await page.getByRole("button", {name: "Preview candidate view"}).click();
  await expect(page.getByText(/quality of judgment matters more than polish/i)).toBeVisible();
});

test("validates thin input and recalculates the weighted signal", async ({page}) => {
  await page.goto("/");
  await page.getByLabel("Job description").fill("too short");
  await page.getByRole("button", {name: "Generate assessment"}).click();
  await expect(page.locator("p.error")).toContainText("at least 20 words");
  await page.getByLabel("Trade-off quality score").fill("1");
  await expect(page.getByText("58/100")).toBeVisible();
  await expect(page.getByText("Insufficient evidence")).toBeVisible();
});

test("has no horizontal overflow on mobile", async ({page}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
